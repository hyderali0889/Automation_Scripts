from zk import ZK
import pandas as pd
from datetime import datetime, date
import time

# List of all your devices
devices = [
# Add your Devices Here
]

# Today's date (to filter attendance)

today = date.today()


all_attendance = []

print("Starting to fetch data from all devices...\n")

for device in devices:
    ip = device["ip"]
    location = device["name"]
    password = device["pwd"]
    
    print(f"Connecting to {location} ({ip})...")
    
    try:
        zk = ZK(ip, port=4370, timeout=60, password=password, force_udp=False)
        conn = zk.connect()
        
        print(f"   Connected! Device: {conn.get_device_name().strip() or location}")

        # Step 1: Get all users and create a mapping User ID → Name
        users = conn.get_users()
        user_dict = {user.user_id: user.name.strip() if user.name else f"User_{user.user_id}" 
                     for user in users}

        # Step 2: Get attendance
        attendance = conn.get_attendance()

        # Step 3: Filter today's records and enrich with name + location
        for att in attendance:
            if att.timestamp.date() == today:  # Only today's records
                employee_name = user_dict.get(att.user_id, f"Unknown_{att.user_id}")
                
                all_attendance.append({
                    "Location": location,
                    "User ID": att.user_id,
                    "Employee Name": employee_name,
                    "Timestamp": att.timestamp,
                    "Date": att.timestamp.strftime("%Y-%m-%d"),
                    "Time": att.timestamp.strftime("%H:%M:%S"),
                    "Status": att.status,        # 0=Check-in, 1=Check-out, etc.
                    "Status Text": {0: "Check In", 1: "Check Out", 2: "Break Out", 3: "Break In", 4: "OT In", 5: "OT Out"}.get(att.status, "Unknown"),
                    "Punch Type": att.punch,     # Raw punch code
                })

        conn.disconnect()
        print(f"   Success! Found {len([a for a in attendance if a.timestamp.date() == today])} records for today.\n")
        time.sleep(1)  # Be gentle with the devices

    except Exception as e:
        print(f"   FAILED to connect to {location} ({ip}): {str(e)}\n")
        continue

# Convert to DataFrame
df = pd.DataFrame(all_attendance)

# Sort by timestamp
df = df.sort_values(by="Timestamp", ascending=True)

# Optional: Remove duplicates (in case someone punched multiple times at same second)
df = df.drop_duplicates(subset=["User ID", "Timestamp"], keep="first")

print(f"\nDONE! Total attendance records for {today}: {len(df)}")
print(f"Unique employees today: {df['User ID'].nunique()}\n")

# Display first 20 records
print(df[['Location', 'Employee Name', 'User ID', 'Time', 'Status Text']].head(20).to_string(index=False))

# Save to Excel (with timestamp)
filename = f"Attendance_{today}.xlsx"
df.to_excel(filename, index=False)
print(f"\nFull report saved to: {filename}")