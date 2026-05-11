# Attendance Dashboard - README.md

# Attendance Dashboard System

A full-stack Attendance Monitoring Dashboard built using:

- Frontend: React.js
- Backend: Python Flask API
- Communication: REST API using Axios

This project allows administrators or HR staff to:

- View employee attendance records
- Filter absentees
- Identify late comers
- Search employees by name or location
- Filter attendance by branch/location
- Refresh attendance data dynamically

---

# Features

## Frontend Features

### Attendance Table
Displays attendance data including:

- Location
- User ID
- Employee Name
- Date
- Time
- Status Text
- Presence
- Status
- Punch Type

---

### Filters

#### Filter by Attendance Type
- All Employees
- Absentees
- Late Comers

Late comers are automatically detected if:

```text
First Check In > 09:00:00
````

---

### Search Functionality

Search by:

* Employee Name
* Location

---

### Location Dropdown Filter

Filter attendance records by office/branch location.

---

### Refresh Button

Reloads live attendance data from the Flask backend.

---

# Project Structure

```bash
attendance-system/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   │   └── App.js
│   ├── package.json
│   └── ...
│
└── README.md
```

---

# Frontend Setup (React)

## 1. Create React App

```bash
npx create-react-app attendance-frontend
```

---

## 2. Install Dependencies

```bash
npm install axios
```

---

## 3. Replace App.js

Replace:

```bash
src/App.js
```

with the provided source code.

---

## 4. Start Frontend

```bash
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

# Backend Setup (Flask)

## Install Python Dependencies

```bash
pip install flask flask-cors pandas
```

Optional:

```bash
pip install openpyxl
```

if reading Excel files.

---

## Example Flask Backend

```python
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/report')
def report():
    data = [
        {
            "Location": "HQ",
            "User ID": "1001",
            "Employee Name": "John Doe",
            "Date": "2026-05-11",
            "Time": "09:15:00",
            "Status Text": "Check In",
            "Presence": "Present",
            "Status": "Late",
            "Punch Type": "Biometric",
            "Timestamp": "2026-05-11T09:15:00"
        }
    ]
    return jsonify(data)

if __name__ == '__main__':
    app.run(port=3001, debug=True)
```

---

## Run Flask Backend

```bash
python server.py
```

Backend runs on:

```text
http://localhost:5000
```

---

# API Endpoint

## GET /report

Returns attendance records in JSON format.

### Example Response

```json
[
  {
    "Location": "HQ",
    "User ID": "1001",
    "Employee Name": "John Doe",
    "Date": "2026-05-11",
    "Time": "09:15:00",
    "Status Text": "Check In",
    "Presence": "Present",
    "Status": "Late",
    "Punch Type": "Biometric",
    "Timestamp": "2026-05-11T09:15:00"
  }
]
```

---

# Attendance Logic

## Absentees

Employees where:

```text
Presence === "Absent"
```

---

## Late Comers

Employee is marked late if:

```text
First "Check In" time > 09:00:00
```

The system automatically:

1. Groups punches by user
2. Sorts timestamps
3. Detects first check-in
4. Marks late employees

---

# Technologies Used

## Frontend

* React.js
* Axios
* JavaScript
* HTML/CSS

## Backend

* Python
* Flask
* Flask-CORS

---

# Future Improvements

* Export reports to Excel/PDF
* Authentication/Login system
* Real-time attendance updates
* Charts and analytics
* Pagination
* Mobile responsive UI
* Dark mode
* Department filters

---

# Troubleshooting

## CORS Errors

Install Flask-CORS:

```bash
pip install flask-cors
```

Then enable:

```python
from flask_cors import CORS
CORS(app)
```

---

## Backend Not Connecting

Make sure:

* Flask backend is running on port 3001
* React frontend runs on port 3000
* Firewall is not blocking localhost ports

---

# Author

Attendance Dashboard System built using React and Flask.

```
Created By Hayder Ali
```
