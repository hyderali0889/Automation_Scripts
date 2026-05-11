import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx'; // Install with: npm install xlsx
import './App.css';
import employeeData from './All_Employee'; // Ensure this JSON file is in the same directory
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid,ResponsiveContainer } from 'recharts';


const users = {
  'Admin Wing': 'password1',
  'Boys Wing Morning': 'password2',
  'Boys Wing Afternoon': 'password3',
  'Pre-School Wing Morning': 'password4',
  'Pre-School Wing Afternoon': 'password5',
  'Junior Wing Morning': 'password3',
  'Junior Wing Afternoon': 'password4',
  'Senior Girls Wing Morning': 'password5',
  'Senior Girls Wing Afternoon': 'password5',
};



function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedUser, setSelectedUser] = useState('Admin Wing');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null);

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  // Filters
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedStatusText, setSelectedStatusText] = useState('all');
  const [selectedPresence, setSelectedPresence] = useState('all');
  const [selectedPunchType, setSelectedPunchType] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedWing, setSelectedWing] = useState('all');
  const [showReports, setShowReports] = useState(false);
  const [selectedDate, setSelectedDate] = useState(''); // YYYY-MM-DD
  const [dateError, setDateError] = useState('');

  // Derived
  // const [locations, setLocations] = useState([]);
  // const [statusTexts, setStatusTexts] = useState([]);
  // const [punchTypes, setPunchTypes] = useState([]);
  const [uniqueWings, setUniqueWings] = useState([]);

  const [sortBy, setSortBy] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [summary, setSummary] = useState({ total: 0, absent: 0, late: 0, present: 0 });

  // Create employee map from JSON (Employee_ID to wings)
  const employeeMap = {};
  Object.values(employeeData).forEach(emp => {
    const id = emp['Employee_ID '].trim(); // Trim space in key
    employeeMap[id] = {
      Wing_1: emp['Wing_1'],
      Wing_2: emp['Wing_2'],
    };
  });

  useEffect(() => {
    if (isLoggedIn) {
      fetchData();
    }
  }, [isLoggedIn]);

  // const fetchData = async () => {
  //   try {
  //     setLoading(true);
  //     setProgress(0);

  //     const interval = setInterval(() => {
  //       setProgress(prev => {
  //         if (prev >= 90) return prev;
  //         return prev + Math.random() * 15;
  //       });
  //     }, 800);

  //     const response = await axios.get('http://10.0.0.155:5000/report');
  //     clearInterval(interval);
  //     setProgress(100);

  //     // Enhance data with wings
  //     console.log(JSON.stringify(response.data));
      
  //     const enhancedData = response.data.data.map(row => ({
  //       ...row,
  //       Wing1: employeeMap[row['User ID']]?.Wing_1 || 'Unknown Wing',
  //       Wing2: employeeMap[row['User ID']]?.Wing_2 || 'Unknown Wing',
  //     }));

  //     setData(enhancedData);

  //     // Extract unique values
  //     // const uniqueLocs = ['all', ...new Set(enhancedData.map(row => row.Location).filter(Boolean))];
  //     // const uniqueStatus = ['all', ...new Set(enhancedData.map(row => row['Status Text']).filter(Boolean))];
  //     // const uniquePunch = ['all', ...new Set(enhancedData.map(row => row['Punch Type']).filter(Boolean))];
  //     const wings = new Set(enhancedData.flatMap(row => [row.Wing1, row.Wing2]).filter(Boolean));
  //     const uniqueWingsList = ['all', ...wings];

  //     // setLocations(uniqueLocs);
  //     // setStatusTexts(uniqueStatus);
  //     // setPunchTypes(uniquePunch);
  //     setUniqueWings(uniqueWingsList);

  //     setTimeout(() => setLoading(false), 300);
  //   } catch (err) {
  //     setError(err.message || 'Failed to fetch data');
  //     setLoading(false);
  //   }
  // };

const fetchData = async () => {
  if (!selectedDate) return; // safety

  try {
    setLoading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 15;
      });
    }, 800);

    // Send the date as query parameter
    const response = await axios.get('http://10.0.0.155:5000/report', {
      params: { date: selectedDate }
    });

    clearInterval(interval);
    setProgress(100);

    // Enhance data with wings (your existing code)
    const enhancedData = response.data.data.map(row => ({
      ...row,
      Wing1: employeeMap[row['User ID']]?.Wing_1 || 'Unknown Wing',
      Wing2: employeeMap[row['User ID']]?.Wing_2 || 'Unknown Wing',
    }));

    setData(enhancedData);

    // Extract unique wings etc. (keep your existing code)
    const wings = new Set(enhancedData.flatMap(row => [row.Wing1, row.Wing2]).filter(Boolean));
    const uniqueWingsList = ['all', ...wings];
    setUniqueWings(uniqueWingsList);

    setTimeout(() => setLoading(false), 300);
  } catch (err) {
    setError(err.message || 'Failed to fetch data');
    setLoading(false);
  }
};

  useEffect(() => {
    if (isLoggedIn && !loading) {
      applyFilters();
    }
  }, [data, filterType, search, selectedLocation, selectedStatusText, selectedPresence, selectedPunchType, dateFrom, dateTo, selectedWing, sortBy, sortDir, loading, isLoggedIn]);

  const applyFilters = () => {
  if (!data.length) {
    setFilteredData([]);
    setSummary({ total: 0, absent: 0, late: 0, present: 0 });
    return;
  }

  // First: Apply all filters to get filteredData
  let filtered = data.filter(row => {
    // Main filter type
    if (filterType === 'absent' && row.Presence !== 'Absent') return false;
    if (filterType === 'late') {
      // We'll handle late separately below
    }

    // Wing filter
    if (selectedWing !== 'all' && row.Wing1 !== selectedWing && row.Wing2 !== selectedWing) return false;

    // Other filters
    if (selectedLocation !== 'all' && row.Location !== selectedLocation) return false;
    if (selectedStatusText !== 'all' && row['Status Text'] !== selectedStatusText) return false;
    if (selectedPresence !== 'all' && row.Presence !== selectedPresence) return false;
    if (selectedPunchType !== 'all' && row['Punch Type'] !== selectedPunchType) return false;

    // Date range
    if (dateFrom && row.Date < dateFrom) return false;
    if (dateTo && row.Date > dateTo) return false;

    // Search
    if (search) {
      const lower = search.toLowerCase();
      if (!(
        (row['Employee Name'] || '').toLowerCase().includes(lower) ||
        (row.Location || '').toLowerCase().includes(lower) ||
        (row['User ID'] || '').toString().includes(lower) ||
        (row.Wing1 || '').toLowerCase().includes(lower) ||
        (row.Wing2 || '').toLowerCase().includes(lower)
      )) return false;
    }

    return true;
  });

  // Now calculate late users based on filtered data only
  const userPunches = {};
  const filteredUserIds = new Set();

  filtered.forEach(row => {
    filteredUserIds.add(row['User ID']);

    if (row.Presence === 'Absent') return;

    const uid = row['User ID'];
    if (!userPunches[uid]) {
      userPunches[uid] = { punches: [] };
    }
    userPunches[uid].punches.push({
      ...row,
      Timestamp: new Date(row.Timestamp || row.Date + 'T' + row.Time)
    });
  });

  const lateUsers = new Set();
  for (const uid in userPunches) {
    const sorted = userPunches[uid].punches.sort((a, b) => a.Timestamp - b.Timestamp);
    const firstIn = sorted.find(p => p['Status Text'] === 'Check In');
    if (firstIn && firstIn.Time > '09:00:00') {
      lateUsers.add(uid);
    }
  }

  // Handle special filterType: late
  if (filterType === 'late') {
    filtered = filtered.filter(row => lateUsers.has(row['User ID']));
  }

  // Sorting
  if (sortBy) {
    filtered = [...filtered].sort((a, b) => {
      let valA = a[sortBy] ?? '';
      let valB = b[sortBy] ?? '';

      if (sortBy === 'Date') {
        valA = new Date(valA || '1970-01-01');
        valB = new Date(valB || '1970-01-01');
      } else if (sortBy === 'Time') {
        valA = parseTime(valA);
        valB = parseTime(valB);
      } else if (sortBy === 'User ID') {
        valA = Number(valA) || 0;
        valB = Number(valB) || 0;
      } else {
        valA = valA.toString().toLowerCase();
        valB = valB.toString().toLowerCase();
      }

      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Calculate summary based on currently filtered unique employees
  const uniqueFilteredUsers = filteredUserIds.size;
  const absentInView = [...filteredUserIds].filter(uid => 
    filtered.some(row => row['User ID'] === uid && row.Presence === 'Absent')
  ).length;

  const presentInView = uniqueFilteredUsers - absentInView;
  const lateInView = [...lateUsers].filter(uid => filteredUserIds.has(uid)).length;

  setSummary({
    total: uniqueFilteredUsers,
    present: presentInView,
    absent: absentInView,
    late: lateInView
  });

  setFilteredData(filtered);
};

  const timeFromSeconds = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };


  const parseTime = (timeStr) => {
    if (!timeStr) return 0;
    const [h, m, s = 0] = timeStr.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  };

  const handleSort = (col) => {
    if (sortBy === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

const handleLogin = () => {
  if (!selectedDate) {
    setDateError('Please select a date');
    return;
  }

  const chosenDate = new Date(selectedDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day

  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6); // 6 days ago = 7-day window including today

  if (chosenDate > today || chosenDate < sevenDaysAgo) {
    setDateError('Please select a date within the last 7 days only');
    return;
  }

  setDateError(''); // Clear error if valid

  // Proceed with password check
  if (users[selectedUser] === password) {
    setIsLoggedIn(true);
    setLoginError(null);
  } else {
    setLoginError('Invalid username or password');
  }
};
  const getSortIcon = (col) => {
    if (sortBy !== col) return '↕';
    return sortDir === 'asc' ? '↑' : '↓';
  };

  const exportToExcel = () => {
    const exportData = filteredData.map(row => ({
      Location: row.Location || '-',
      'User ID': row['User ID'],
      'Employee Name': row['Employee Name'] || '-',
      Date: row.Date || '-',
      Time: row.Time || '-',
      'Status Text': row['Status Text'] || '-',
      Presence: row.Presence || '-',
      Status: row.Status || '-',
      'Punch Type': row['Punch Type'] || '-',
      'Wing 1': row.Wing1 || '-',
      'Wing 2': row.Wing2 || '-',
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance');
    XLSX.writeFile(wb, 'attendance_report.xlsx');
  };


    const printResults = () => {
    // Create a clean printable version of the filtered data
    const printWindow = window.open('', '', 'width=900,height=600');
    
    // Get summary info
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    // Build table rows
    const rows = filteredData.map(row => `
      <tr>
        <td>${row['User ID'] || '-'}</td>
        <td>${row['Employee Name'] || '-'}</td>
        <td>${row.Date || '-'}</td>
        <td>${row.Time || '-'}</td>
        <td>${row.Presence || '-'}</td>
        <td>${row['Status Text'] || '-'}</td>
        <td>${row.Location || '-'}</td>
      </tr>
    `).join('');

    // Active filters summary for print header
    let activeFilters = [];
    if (selectedPresence !== 'all') activeFilters.push(`Presence: ${selectedPresence}`);
    if (selectedWing !== 'all') activeFilters.push(`Wing: ${selectedWing}`);
    if (search) activeFilters.push(`Search: "${search}"`);

    const filterSummary = activeFilters.length > 0 
      ? `<p style="margin: 10px 0; color: #555;"><strong>Applied Filters:</strong> ${activeFilters.join(' | ')}</p>`
      : '<p style="margin: 10px 0; color: #555;">No filters applied</p>';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Daily Attendance Report - Print</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              color: #333;
            }
            h1, h2, h3 {
              text-align: center;
              color: #2c3e50;
            }
            .header-info {
              text-align: center;
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }
            th, td {
              border: 1px solid #999;
              padding: 10px;
              text-align: left;
            }
            th {
              background-color: #f2f2f2;
              font-weight: bold;
            }
            .badge-present { color: green; font-weight: bold; }
            .badge-absent { color: red; font-weight: bold; }
            .footer {
              margin-top: 40px;
              text-align: center;
              color: #777;
              font-size: 12px;
            }
            @media print {
              body { padding: 10px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header-info">
            <h1>Daily Attendance Report</h1>
            <h3>Printed by: ${selectedUser} on ${currentDate} at ${currentTime}</h3>
            <p><strong>Total Records Shown:</strong> ${filteredData.length}</p>
            ${filterSummary}
          </div>

          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Employee Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Presence</th>
                <th>Status</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              ${rows || '<tr><td colspan="7" style="text-align:center;">No records to display</td></tr>'}
            </tbody>
          </table>

          <div class="footer">
            <p>Generated from Attendance System • ${new Date().toLocaleString()}</p>
          </div>

          <script>
            window.onload = function() {
              window.print();
              // Optional: close window after printing (some browsers block this)
              // window.onafterprint = () => window.close();
            }
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
  };

  function ReportsView({ data, onBack, selectedUser }) {
  // === Shift Start Times ===
  const morningStart = '07:00:00';   // Change if needed
  const afternoonStart = '10:30:00'; // 2:00 PM - Change to your second shift time

  const morningSeconds = parseTime(morningStart);
  const afternoonSeconds = parseTime(afternoonStart);

  // Map to store earliest arrival per user
  const userFirstArrival = new Map(); // uid → { timeSec, name, timeStr }

  data.forEach(row => {
    const uid = row['User ID'];
    const name = row['Employee Name'] || `User ${uid}`;
    const timeStr = row.Time;

    if (!timeStr) return;

    const timeSec = parseTime(timeStr);

    if (!userFirstArrival.has(uid) || timeSec < userFirstArrival.get(uid).timeSec) {
      userFirstArrival.set(uid, { timeSec, name, timeStr });
    }
  });

  // Separate late comers by shift
  const morningLate = [];
  const afternoonLate = [];

  userFirstArrival.forEach((info, uid) => {
    const { timeSec, name, timeStr } = info;

    if (timeSec >= morningSeconds && timeSec < afternoonSeconds) {
      // Morning shift: arrived after 9:00 AM but before afternoon start
      if (timeSec > morningSeconds) {
        const minutesLate = Math.round((timeSec - morningSeconds) / 60);
        morningLate.push({ uid, name, arrivalTime: timeStr, minutesLate });
      }
    } else if (timeSec >= afternoonSeconds) {
      // Afternoon shift: arrived after 2:00 PM
      const minutesLate = Math.round((timeSec - afternoonSeconds) / 60);
      afternoonLate.push({ uid, name, arrivalTime: timeStr, minutesLate });
    }
  });

  // Sort both lists: most late first
  morningLate.sort((a, b) => b.minutesLate - a.minutesLate);
  afternoonLate.sort((a, b) => b.minutesLate - a.minutesLate);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Late Arrivals Report - Dual Shifts</h1>
        <p>
          Welcome, <strong>{selectedUser}</strong> | 
          <button onClick={onBack} className="back-btn">← Back to Dashboard</button>
        </p>
      </header>

      <div className="reports-section" style={{ padding: '20px' }}>

        {/* Morning Shift */}
        <h2 style={{ color: '#3498db' }}>🌅 Morning Shift Late Arrivals (After {morningStart})</h2>
        {morningLate.length > 0 ? (
          <>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
              <thead>
                <tr style={{ backgroundColor: '#ebf3fd' }}>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Rank</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>User ID</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Employee Name</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Arrival Time</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Minutes Late</th>
                </tr>
              </thead>
              <tbody>
                {morningLate.map((p, i) => (
                  <tr key={p.uid}>
                    <td style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'center' }}>{i + 1}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.uid}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.arrivalTime}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc', color: '#2980b9', fontWeight: 'bold' }}>
                      {p.minutesLate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={morningLate.map(p => ({ name: p.name, minutesLate: p.minutesLate }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutesLate" fill="#3498db" name="Minutes Late (Morning)" />
              </BarChart>
            </ResponsiveContainer>
          </>
        ) : (
          <p style={{ color: '#27ae60', fontSize: '18px' }}>✅ No late arrivals in Morning Shift!</p>
        )}

        {/* Afternoon Shift */}
        <h2 style={{ color: '#e67e22', marginTop: '60px' }}>🌇 Afternoon Shift Late Arrivals (After {afternoonStart})</h2>
        {afternoonLate.length > 0 ? (
          <>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
              <thead>
                <tr style={{ backgroundColor: '#fdf0e6' }}>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Rank</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>User ID</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Employee Name</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Arrival Time</th>
                  <th style={{ padding: '12px', border: '1px solid #ccc' }}>Minutes Late</th>
                </tr>
              </thead>
              <tbody>
                {afternoonLate.map((p, i) => (
                  <tr key={p.uid}>
                    <td style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'center' }}>{i + 1}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.uid}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{p.arrivalTime}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc', color: '#d35400', fontWeight: 'bold' }}>
                      {p.minutesLate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={afternoonLate.map(p => ({ name: p.name, minutesLate: p.minutesLate }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutesLate" fill="#e67e22" name="Minutes Late (Afternoon)" />
              </BarChart>
            </ResponsiveContainer>
          </>
        ) : (
          <p style={{ color: '#27ae60', fontSize: '18px' }}>✅ No late arrivals in Afternoon Shift!</p>
        )}
      </div>
    </div>
  );
}

if (!isLoggedIn) {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Attendance System</h2>
        <p>Welcome back! Please select a date and log in.</p>

        

        {/* Username */}
        <div className="input-group">
          <label>Username</label>
          <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
            {Object.keys(users).map(user => <option key={user} value={user}>{user}</option>)}
          </select>
        </div>

        <div className="input-group">
  <label>Select Date </label>
  <input
    type="date"
    value={selectedDate}
    onChange={(e) => {
      setSelectedDate(e.target.value);
      setDateError('');
    }}
    className="date-input"
    max={new Date().toISOString().split('T')[0]}  // Today (no future dates)
    min={new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}  // 6 days ago → total 7 days range
    required
  />
  {dateError && <p className="error">{dateError}</p>}
</div>

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {loginError && <p className="error">{loginError}</p>}

        <button onClick={handleLogin} className="login-btn">Login & Load Report</button>
      </div>
    </div>
  );
}

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-card">
          <h2>Loading Attendance Report</h2>
          <p>This may take 3-4 minutes to retrieve all data...</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p>{Math.round(progress)}% complete</p>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) return <div className="error-full">Error: {error}</div>;

  if (showReports) {
  return <ReportsView data={data} onBack={() => setShowReports(false)} selectedUser={selectedUser} />;
}
  return (
    <div className="app-container">
      <header className="header">
        <h1>Daily Attendance Report</h1>
               <p>
          Welcome, <strong>{selectedUser}</strong> | 
          <button onClick={fetchData} className="refresh-btn">Refresh Data ↻</button> | 
          <button onClick={exportToExcel} className="export-btn">Export to Excel ↓</button> | 
          <button onClick={printResults} className="print-btn">Print Report 🖨️</button> | 
          <button onClick={() => setShowReports(true)} className="reports-btn">View Reports 📊</button>
        </p>
      </header>

      {/* Summary Cards */}
      {/* <div className="summary-grid">
        <div className="summary-card total">
          <h3>Total Employees</h3>
          <p className="number">{summary.total}</p>
        </div>
        <div className="summary-card present">
          <h3>Present</h3>
          <p className="number">{summary.present}</p>
        </div>
        <div className="summary-card absent">
          <h3>Absentees</h3>
          <p className="number">{summary.absent}</p>
        </div>
        
      </div> */}

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          {/* <select value={filterType} onChange={e => setFilterType(e.target.value)} className="filter-select">
            <option value="all">All Records</option>
            <option value="absent">Absentees Only</option>
            
          </select> */}

          {/* <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="filter-select">
            {locations.map(loc => <option key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</option>)}
          </select>

          <select value={selectedStatusText} onChange={e => setSelectedStatusText(e.target.value)} className="filter-select">
            {statusTexts.map(st => <option key={st} value={st}>{st === 'all' ? 'All Status' : st}</option>)}
          </select> */}

          <select value={selectedPresence} onChange={e => setSelectedPresence(e.target.value)} className="filter-select">
            <option value="all">All Presence</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
       
          {/* <select value={selectedPunchType} onChange={e => setSelectedPunchType(e.target.value)} className="filter-select">
            {punchTypes.map(pt => <option key={pt} value={pt}>{pt === 'all' ? 'All Punch Types' : pt}</option>)}
          </select> */}

          <select value={selectedWing} onChange={e => setSelectedWing(e.target.value)} className="filter-select">
            {uniqueWings.map(w => <option key={w} value={w}>{w === 'all' ? 'All Wings' : w}</option>)}
          </select>

          {/* <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="date-input" />
          <span style={{ padding: '0 10px', alignSelf: 'center' }}>to</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="date-input" /> */}

          <div className="search-container">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, ID, location, or wing..."
              className="search-input"
            />
            {search && (
              <button onClick={() => setSearch('')} className="clear-search">✕</button>
            )}
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('User ID')} className="sortable">User ID {getSortIcon('User ID')}</th>
              <th onClick={() => handleSort('Employee Name')} className="sortable">Employee Name {getSortIcon('Employee Name')}</th>
              <th onClick={() => handleSort('Date')} className="sortable">Date {getSortIcon('Date')}</th>
              <th onClick={() => handleSort('Time')} className="sortable">Time {getSortIcon('Time')}</th>
              <th onClick={() => handleSort('Presence')} className="sortable">Presence {getSortIcon('Presence')}</th>
              <th onClick={() => handleSort('Status Text')} className="sortable">Status {getSortIcon('Status Text')}</th>
              <th onClick={() => handleSort('Location')} className="sortable">Location {getSortIcon('Location')}</th>
  
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, i) => (
              <tr key={i} className="table-row">
                <td>{row['User ID']}</td>
                <td>{row['Employee Name'] || '-'}</td>
                <td>{row.Date || '-'}</td>
                <td>{row.Time || '-'}</td>
                <td><span className={`badge ${row.Presence?.toLowerCase()}`}>{row.Presence}</span></td>
                <td>{row['Status Text'] || '-'}</td>
                <td>{row.Location || '-'}</td>
               
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="no-records">
            <p>No records match the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}




export default App;