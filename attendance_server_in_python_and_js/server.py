# server.py
# Run with: python server.py
# Install dependencies first:
# pip install flask pyzk pandas openpyxl python-dateutil

from flask import Flask, jsonify, send_file, Response , request
from zk import ZK
import pandas as pd
from datetime import date, datetime
import time
import io
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# CORS(app, resources={
#     r"/report": {"origins": ["http://localhost:3000", "http://192.168.*.*", "http://10.0.*.*"]},
#     r"/download-excel": {"origins": ["http://localhost:3000", "http://192.168.*.*", "http://10.0.*.*"]}
# })


# --------------------- CONFIGURATION ---------------------
devices = [

]

# Device timezone offset (e.g., Saudi Arabia = GMT+3)
DEVICE_TZ_OFFSET_HOURS = 3

STATUS_TEXT = {
    0: "Check In",
    1: "Check Out",
    2: "Break Out",
    3: "Break In",
    4: "OT In",
    5: "OT Out",
}

# --------------------- HELPER FUNCTIONS ---------------------
def get_today_in_device_tz():
    today = date.today()
    # Simple way: assume date is same as server if devices are in same zone
    # For strict GMT+3:
    from datetime import timedelta
    offset = timedelta(hours=DEVICE_TZ_OFFSET_HOURS)
    utc_now = datetime.utcnow()
    device_now = utc_now + offset
    return device_now.date()

def normalize_user_id(uid):
    return str(uid).strip().lstrip('0') or "Unknown"

# # --------------------- MAIN FETCH LOGIC ---------------------
# def generate_report(target_date=None):
#     today = get_today_in_device_tz()
#     today_str = today.strftime("%Y-%m-%d")

#     all_attendance = []
#     all_users_by_location = {}  # {location: {user_id: name}}

#     print(f"\nStarting attendance fetch for {today_str} (Device TZ GMT+{DEVICE_TZ_OFFSET_HOURS})\n")

#     for device in devices:
#         ip = device["ip"]
#         location = device["name"].strip()
#         password = device.get("pwd", 0)

#         print(f"Connecting to {location} ({ip})...")

#         conn = None
#         try:
#             zk = ZK(ip, port=4370, timeout=30, password=password, force_udp=False)
#             conn = zk.connect()

#             device_name = conn.get_device_name().strip() or location
#             print(f"   Connected: {device_name}")

#             # 1. Get Users
#             users = conn.get_users()
#             user_dict = {}
#             for user in users:
#                 uid = normalize_user_id(user.user_id)
#                 name = user.name.strip() if user.name else f"User_{uid}"
#                 user_dict[uid] = name

#             all_users_by_location[location] = user_dict
#             print(f"   Loaded {len(user_dict)} users")

#             # 2. Get Attendance
#             attendance_logs = conn.get_attendance()
#             today_count = 0

#             for att in attendance_logs:
#                 # Convert timestamp to device-local date
#                 att_date = att.timestamp.date()

#                 # Adjust if needed for timezone difference (simple way)
#                 # If devices return local time already, this works fine
#                 if att_date != today:
#                     continue

#                 today_count += 1
#                 uid = normalize_user_id(att.user_id)
#                 name = user_dict.get(uid, f"Unknown_{uid}")

#                 all_attendance.append({
#                     "Location": location,
#                     "User ID": uid,
#                     "Employee Name": name,
#                     "Date": today_str,
#                     "Time": att.timestamp.strftime("%H:%M:%S"),
#                     "Timestamp": att.timestamp,
#                     "Status": att.status,
#                     "Status Text": STATUS_TEXT.get(att.status, "Unknown"),
#                     "Presence": "Present"
#                 })

#             print(f"   Found {today_count} records for today\n")
#             conn.disconnect()
#             time.sleep(1)

#         except Exception as e:
#             print(f"   FAILED ({ip}): {str(e)}\n")
#             if conn:
#                 try:
#                     conn.disconnect()
#                 except:
#                     pass

#     # --------------------- BUILD FINAL REPORT ---------------------
#     report = []

#     # Add present employees
#     for rec in all_attendance:
#         report.append({
#             "Location": rec["Location"],
#             "User ID": rec["User ID"],
#             "Employee Name": rec["Employee Name"],
#             "Date": rec["Date"],
#             "Time": rec["Time"],
#             "Status Text": rec["Status Text"],
#             "Presence": "Present"
#         })

#     # Add absent employees
#     for location, users in all_users_by_location.items():
#         for uid, name in users.items():
#             if not any(r["User ID"] == uid and r["Location"] == location for r in report):
#                 report.append({
#                     "Location": location,
#                     "User ID": uid,
#                     "Employee Name": name,
#                     "Date": today_str,
#                     "Time": None,
#                     "Status Text": None,
#                     "Presence": "Absent"
#                 })

#     # Sort: Present first, then by Location > User ID > Time
#     report.sort(key=lambda x: (
#         0 if x["Presence"] == "Present" else 1,
#         x["Location"],
#         x["User ID"],
#         str(x["Time"] or "")
#     ))

#     print(f"Report generated: {len(report)} total ({len(all_attendance)} present, {len(report) - len(all_attendance)} absent)\n")
#     return today_str, report

def generate_report(target_date=None):
    # If no date provided, use today (in device timezone)
    print(target_date)
    if target_date is None:
        target_date = get_today_in_device_tz()
    
    target_date_str = target_date.strftime("%Y-%m-%d")

    all_attendance = []
    all_users_by_location = {}  # {location: {user_id: name}}

    print(f"\nStarting attendance fetch for {target_date_str} (Device TZ GMT+{DEVICE_TZ_OFFSET_HOURS})\n")

    for device in devices:
        ip = device["ip"]
        location = device["name"].strip()
        password = device.get("pwd", 0)

        print(f"Connecting to {location} ({ip})...")

        conn = None
        try:
            zk = ZK(ip, port=4370, timeout=30, password=password, force_udp=False)
            conn = zk.connect()

            device_name = conn.get_device_name().strip() or location
            print(f"   Connected: {device_name}")

            # 1. Get Users
            users = conn.get_users()
            user_dict = {}
            for user in users:
                uid = normalize_user_id(user.user_id)
                name = user.name.strip() if user.name else f"User_{uid}"
                user_dict[uid] = name

            all_users_by_location[location] = user_dict
            print(f"   Loaded {len(user_dict)} users")

            # 2. Get Attendance
            attendance_logs = conn.get_attendance()
            target_count = 0

            for att in attendance_logs:
                # Convert timestamp to device-local date
                att_date = att.timestamp.date()

                # Only include records from the target date
                if att_date != target_date:
                    continue

                target_count += 1
                uid = normalize_user_id(att.user_id)
                name = user_dict.get(uid, f"Unknown_{uid}")

                all_attendance.append({
                    "Location": location,
                    "User ID": uid,
                    "Employee Name": name,
                    "Date": target_date_str,
                    "Time": att.timestamp.strftime("%H:%M:%S"),
                    "Timestamp": att.timestamp,
                    "Status": att.status,
                    "Status Text": STATUS_TEXT.get(att.status, "Unknown"),
                    "Presence": "Present"
                })

            print(f"   Found {target_count} records for {target_date_str}\n")
            conn.disconnect()
            time.sleep(1)

        except Exception as e:
            print(f"   FAILED ({ip}): {str(e)}\n")
            if conn:
                try:
                    conn.disconnect()
                except:
                    pass

    # --------------------- BUILD FINAL REPORT ---------------------
    report = []

    # Add present employees
    for rec in all_attendance:
        report.append({
            "Location": rec["Location"],
            "User ID": rec["User ID"],
            "Employee Name": rec["Employee Name"],
            "Date": rec["Date"],
            "Time": rec["Time"],
            "Status Text": rec["Status Text"],
            "Presence": "Present"
        })

    # Add absent employees (those who exist on device but have no punch on target date)
    for location, users in all_users_by_location.items():
        for uid, name in users.items():
            if not any(r["User ID"] == uid and r["Location"] == location for r in report):
                report.append({
                    "Location": location,
                    "User ID": uid,
                    "Employee Name": name,
                    "Date": target_date_str,
                    "Time": None,
                    "Status Text": None,
                    "Presence": "Absent"
                })

    # Sort: Present first, then by Location > User ID > Time
    report.sort(key=lambda x: (
        0 if x["Presence"] == "Present" else 1,
        x["Location"],
        x["User ID"],
        str(x["Time"] or "")
    ))

    present_count = len(all_attendance)
    absent_count = len(report) - present_count

    print(f"Report generated for {target_date_str}: {len(report)} total ({present_count} present, {absent_count} absent)\n")
    return target_date_str, report


# --------------------- ROUTES ---------------------
# @app.route("/report")
# def get_report():
#     try:
#         date_str, data = generate_report()
#         return jsonify({
#             "success": True,
#             "date": date_str,
#             "total": len(data),
#             "present": len([r for r in data if r["Presence"] == "Present"]),
#             "absent": len([r for r in data if r["Presence"] == "Absent"]),
#             "data": data
#         })
#     except Exception as e:
#         return jsonify({"success": False, "error": str(e)}), 500

@app.route("/report")
def get_report():
    try:
        requested_date_str = request.args.get('date')  # e.g., "2025-12-21"
        print(f"Requested date: {requested_date_str}")
        if requested_date_str:
            try:
                target_date = datetime.strptime(requested_date_str, '%Y-%m-%d').date()
            except ValueError:
                return jsonify({"success": False, "error": "Invalid date format. Use YYYY-MM-DD"}), 400
        else:
            target_date = None  # Will use today

        date_str, data = generate_report(target_date=target_date)

        return jsonify({
            "success": True,
            "date": date_str,
            "total": len(data),
            "present": len([r for r in data if r["Presence"] == "Present"]),
            "absent": len([r for r in data if r["Presence"] == "Absent"]),
            "data": data
        })

    except Exception as e:
        return jsonify({"success": False, "error123": str(e)}), 500

@app.route("/download-excel")
def download_excel():
    try:
        date_str, data = generate_report()

        df = pd.DataFrame(data)

        # Create Excel in memory
        output = io.BytesIO()
        with pd.ExcelWriter(output, engine='openpyxl') as writer:
            df.to_excel(writer, index=False, sheet_name='Attendance Report')

        output.seek(0)

        return send_file(
            output,
            as_attachment=True,
            download_name=f"Attendance_{date_str}.xlsx",
            mimetype="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        )
    except Exception as e:
        return Response(str(e), status=500)

@app.route("/")
def index():
    return """
    <h1>ZKTeco Attendance Server</h1>
    <p>Endpoints:</p>
    <ul>
        <li><a href="/report">/report</a> → JSON report (today's attendance + absent)</li>
        <li><a href="/download-excel">/download-excel</a> → Download Excel file</li>
    </ul>
    <p>Server running successfully!</p>
    """

# --------------------- RUN SERVER ---------------------
if __name__ == "__main__":
    print("Starting Python Attendance Server on http://localhost:5000")
    app.run(host="10.0.0.155", port=5000, debug=False)