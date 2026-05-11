# ZK Attendance Data Fetcher

A Python-based automation tool that connects to multiple **ZKTeco biometric attendance devices** and extracts daily attendance records into a structured Excel report.

---

# Features

## Multi-Device Support

Connects to multiple biometric devices at once:

- Multiple office locations
- Multiple IP-based devices
- Individual device authentication support

---

## Live Attendance Extraction

Fetches:

- User attendance logs
- Check-in / Check-out records
- Break logs (if supported)
- Overtime punches

---

## User Mapping System

Automatically maps:

```text
User ID → Employee Name
```

So raw biometric IDs become readable employee records.

---

## Smart Filtering

Only extracts:

```text
Today's attendance records
```

based on system date:

```python
date.today()
```

---

## Data Enrichment

Each record includes:

- Location (device name)
- Employee Name
- User ID
- Timestamp
- Date
- Time
- Status (raw)
- Status Text (human readable)
- Punch Type

---

## Excel Report Generation

Automatically generates:

```text
Attendance_YYYY-MM-DD.xlsx
```

---

# Project Structure

```bash
attendance-zk-fetcher/
│
├── attendance_fetch.py
├── requirements.txt
└── README.md
```

---

# Requirements

## Python Version

```text
Python 3.7+
```

---

## Install Dependencies

```bash
pip install zk pandas openpyxl
```

---

## Required Libraries

| Library | Purpose |
|--------|--------|
| zk | Connect to biometric devices |
| pandas | Data processing |
| openpyxl | Excel export |

---

# Device Configuration

Add your devices in this format:

```python
devices = [
    {
        "ip": "192.168.1.201",
        "name": "Main Office",
        "pwd": 0
    },
    {
        "ip": "192.168.1.202",
        "name": "Branch Office",
        "pwd": 0
    }
]
```

---

# How It Works

## Step 1: Connect to Device

Uses:

```python
ZK(ip, port=4370)
```

Default port:

```text
4370
```

---

## Step 2: Fetch Users

Maps biometric users:

```python
user.user_id → user.name
```

Fallback:

```text
User_123
```

---

## Step 3: Fetch Attendance Logs

Pulls:

```python
conn.get_attendance()
```

---

## Step 4: Filter Today’s Data

Only keeps records where:

```python
att.timestamp.date() == today
```

---

## Step 5: Format Data

Each record includes:

- Time formatting
- Status decoding
- Location tagging

---

## Step 6: Export to Excel

Saved as:

```text
Attendance_YYYY-MM-DD.xlsx
```

---

# Attendance Status Mapping

| Code | Meaning |
|------|--------|
| 0 | Check In |
| 1 | Check Out |
| 2 | Break Out |
| 3 | Break In |
| 4 | OT In |
| 5 | OT Out |

---

# Output Example

```text
DONE! Total attendance records for 2026-05-11: 245
Unique employees today: 32
```

---

# Sample Table Output

| Location | Employee Name | User ID | Time | Status |
|----------|--------------|--------|------|--------|
| HQ | John Doe | 1001 | 08:55:12 | Check In |
| HQ | John Doe | 1001 | 17:01:22 | Check Out |

---

# Device Connection Flow

```text
Connect → Authenticate → Fetch Users → Fetch Attendance → Filter → Format → Export
```

---

# Error Handling

The script handles:

- ❌ Device offline
- ❌ Wrong password
- ❌ Network timeout
- ❌ Missing device response
- ❌ Invalid attendance data

---

# Logging Behavior

Console output shows:

- Connection status per device
- Number of records fetched
- Failures per device
- Final summary report

---

# Performance Notes

- Uses 1-second delay between devices:
```python
time.sleep(1)
```

- Prevents overload on biometric hardware

---

# Possible Improvements

## Recommended Enhancements

### 1. API Backend Integration
Send data to Flask API instead of Excel only

---

### 2. Database Storage
Store records in:

- PostgreSQL
- MySQL
- MongoDB

---

### 3. Real-Time Dashboard
Connect with:

- React frontend
- Live attendance monitoring system

---

### 4. Scheduled Automation
Run script using:

- Windows Task Scheduler
- Cron jobs (Linux)

---

### 5. Notification System
Send alerts for:

- Late employees
- Absentees
- Device failures

---

### 6. Multi-Day Reports
Add support for:

- Date range filtering
- Weekly/monthly reports

---

# Security Notes

- Device passwords must be secured
- Do not expose biometric IPs publicly
- Use VPN if accessing remote devices
- Restrict network access to port 4370

---

# Troubleshooting

## Device Not Connecting

Check:

- IP address correct
- Device is online
- Port 4370 open
- Firewall rules
- Correct password

---

## No Data Returned

Possible reasons:

- No punches today
- Device time mismatch
- Incorrect filtering logic

---

# Technologies Used

- Python
- ZK SDK (biometric integration)
- Pandas
- OpenPyXL
- Time & datetime modules

---

# Author

Automated Attendance System using ZKTeco biometric devices and Python.


```
Created By Hayder Ali
```