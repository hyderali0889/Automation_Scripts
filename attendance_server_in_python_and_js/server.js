// backend/server.js - Run this with Node.js (node server.js)
// This is the modified Node.js script turned into an Express server.
// Install dependencies: npm install express zklib exceljs cors
// Note: Assuming 'zkteco-js' or 'zk-lib' package; if errors, try other ZK libs.

const express = require("express");
const cors = require("cors");
const ZKLib = require("zkteco-js"); 
// Assuming this package works

const app = express();
const port = 3001; 

app.use(cors()); // Allow React frontend to connect

// --- CONFIGURATION: Device List ---
const devices = [
//   {
//     ip: "10.0.11.102",
//     name: "Male-Reception-Infront-of-IT",
//     pwd: 0,
//     mach: 102,
//   },
//  { ip: "10.0.11.103", name: "Male Coridore", pwd: 0, mach: 103 },
//   { ip: "10.0.11.126", name: "Female Ground Floor", pwd: 0, mach: 104 },
  { ip: "10.0.12.184", name: "Female 1st Floor", pwd: 58455, mach: 105 },
//   { ip: "10.0.11.128", name: "Female 2nd Floor", pwd: 0, mach: 106 },
];
// --- END CONFIGURATION ---

/**
 * Calculates "today's" date string (YYYY-MM-DD) relative to a fixed time zone offset.
 * We assume the device timezone is GMT+0300 based on your sample data.
 */
function getTodayStr() {
  const offsetHours = 3; // Fixed offset for your devices (GMT+0300)
  const msPerHour = 3600000;
  const now = new Date();
  
  // 1. Get current time in UTC
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  
  // 2. Add the target offset to get the time in the device's timezone
  const targetTime = new Date(utc + (msPerHour * offsetHours));
  
  // 3. Return the YYYY-MM-DD part from the calculated time
  return targetTime.toISOString().split('T')[0];
}

// Global collections
let allAttendance = []; 
let allUsersPerLocation = {}; 

const statusTextMap = {
  0: "Check In",
  1: "Check Out",
  2: "Break Out",
  3: "Break In",
  4: "OT In",
  5: "OT Out",
};

// Normalize all user IDs coming from devices (removes leading zeros/whitespace)
const normalizeId = (id) =>
  String(id ?? "")
    .trim()
    .replace(/^0+/, "");
const normalizeLocation = s => String(s).trim();

async function fetchFromDevice(device) {
  const { ip, name, pwd } = device;
  const location = normalizeLocation(name);
  const password = pwd; 

  console.log(`Connecting to ${location} (${ip})...`);

  // Parameters: ip, port, timeout, inport (source port)
  const zk = new ZKLib(ip, 4370, 1000000, 5200  );

  try {
  
    await zk.createSocket();
    
    if (password && password !== 0) {
        console.log("   (Password-protected device – manual auth may be needed for some functions)");
    }

    const deviceName = (await zk.getDeviceName()) || location;
    console.log(`   Connected! Device: ${deviceName.trim()}`);

    // --- 1. Get Users ---
    const users = await zk.getUsers();
    const locationUsers = new Map();


  (users.data || users).forEach((user) => {
      // PRIORITIZE userid (the real employee ID) — same order as in attendance!
      const rawUserId = user.userid ?? user.userId ?? user.id ?? user.uid;
      const userId = normalizeId(rawUserId);
      const name = user.name ? user.name.trim() : `User_${userId}`;

      if (userId) {
        locationUsers.set(userId, name);
      //  console.log(userId,name);
        
      } else {
        console.log("Warning: User with no ID skipped:", user);
      }
    });

    allUsersPerLocation[location] = locationUsers;
    console.log(`   Found ${locationUsers.size} users.`);

    // --- 2. Get Attendance ---
    const attendance = await zk.getAttendances();
    let todayRecords = 0;
    const todayStr = getTodayStr(); // YYYY-MM-DD based on GMT+0300

   attendance.data.forEach(att => {
    //console.log(att);
  const timestampStr = String(att.record_time || att.timestamp || att.attTime || "");
  if (!timestampStr) return;

  const attDateObj = new Date(timestampStr);
  const offsetHours = 3;
  const msPerHour = 3600000;
  const utc = attDateObj.getTime() + (attDateObj.getTimezoneOffset() * 60000);
  const targetTime = new Date(utc + (msPerHour * offsetHours));
  const attDate = targetTime.toISOString().split('T')[0];

  if (attDate !== todayStr) return;

  todayRecords++;

  // <-- FIXED -->
  // const userIdRaw = att.uid ?? att.userid ?? att.userId ?? att.user_id;
  const rawUserId = att.user_id ?? att.userId ?? att.id ?? att.uid; 
  const userId = normalizeId(rawUserId);
  //console.log(`the user is ${JSON.stringify(att)}`);
  
  const employeeName = locationUsers.get(userId) || `Unknown_${userId}`;
  
  
  

  const fullTime = targetTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  allAttendance.push({
    Location: location,
    "User ID": userId,
    "Employee Name": employeeName,
    Timestamp: timestampStr,
    Date: attDate,
    Time: fullTime,
    Status: att.state ?? att.recordType,
    "Status Text": statusTextMap[att.state ?? att.recordType] || "Unknown",
    Presence: "Present"
  });
});



    await zk.disconnect();
    console.log(`Success! Found ${todayRecords} records for today (GMT+0300).\n   `);
    await new Promise((r) => setTimeout(r, 1000));
  } catch (err) {
    console.log(`FAILED to connect or fetch data: ${err.message || err}\n`);
    if (zk) await zk.disconnect().catch(() => {});
  }
}


async function generateReport() {
  // Reset global collections
  allAttendance = [];
  allUsersPerLocation = {};

  // Fetch data from all devices
  for (const device of devices) {
    await fetchFromDevice(device);
  }

  const todayStr = getTodayStr();
  const report = [];

  // 1️⃣ Add all present users first
  allAttendance.forEach((rec) => {
   // console.log(rec);
    
    report.push({
      Location: rec.Location,
      "User ID": rec["User ID"],
      "Employee Name": rec["Employee Name"],
      Date: rec.Date,
      Time: rec.Time,
      Status: rec.Status,
      "Status Text": rec["Status Text"],
      "Punch Type": rec["Punch Type"],
      Presence: "Present",
    });
  });

  // 2️⃣ Add all absent users
  for (const [location, usersMap] of Object.entries(allUsersPerLocation)) {
    for (const [userId, userName] of usersMap.entries()) {
      const alreadyInReport = report.some(
        (r) => r.Location === location && r["User ID"] === userId
      );

      if (!alreadyInReport) {
        report.push({
          Location: location,
          "User ID": userId,
          "Employee Name": userName,
          Date: todayStr,
          Time: null,
          Status: null,
          "Status Text": null,
          "Punch Type": null,
          Presence: "Absent",
        });
      }
    }
  }

  // 3️⃣ Sort the report: Present first (by Location → User ID → Time), then Absent
  report.sort((a, b) => {
    if (a.Presence !== b.Presence) {
      return a.Presence === "Present" ? -1 : 1;
    }
    if (a.Location !== b.Location)
      return a.Location.localeCompare(b.Location);
    if (a["User ID"] !== b["User ID"])
      return a["User ID"].localeCompare(b["User ID"]);
    return (a.Time || "").localeCompare(b.Time || "");
  });

  return report;
}




app.get("/report", async (req, res) => {
  try {
    console.log("Report requested - starting data fetch...");
    const data = await generateReport();
    console.log(`Report generated successfully: ${data.length} rows`);

    res.json(data);
  } catch (err) {
    console.error("FATAL ERROR in generateReport:", err);
    console.error(err.stack);
    if (!res.headersSent) {
      res.status(500).json({
        error: "Failed to generate report",
        message: err.message || String(err),
      });
    }
  }
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});