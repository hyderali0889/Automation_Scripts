# Automation & Systems Toolkit (Full Project Suite)

A centralized automation repository containing multiple **IT, DevOps, Networking, and Data Automation scripts** built using:

- Python
- PowerShell
- SSH automation
- API integration
- Microsoft Teams automation
- Windows server management tools

This project is designed for:

- IT administrators
- System engineers
- School labs
- Automation engineers
- Data operations teams

---

# 📁 Project Overview

This repository contains multiple independent automation modules:

---

# 🚀 Included Modules

## 1. Attendance System (React + Flask)

📂 `attendance-frontend/` + backend Flask API

### Features:
- Real-time attendance dashboard
- Absentees detection
- Late comer tracking
- Location-based filtering
- Search functionality

---

## 2. Biometric Attendance Fetcher (ZK Devices)

📄 `zk_attendance_fetcher.py`

### Features:
- Connects to ZKTeco devices
- Pulls attendance logs
- Maps User IDs to names
- Generates Excel reports
- Multi-device support

---

## 3. Secure File Encryptor (AES-256)

📄 `secure_file_encryptor.py`

### Features:
- AES-256-GCM encryption
- Password-based key derivation
- File encryption & decryption
- Secure file handling

---

## 4. Microsoft Teams Automation Suite (PowerShell)

📄 PowerShell scripts

### Features:
- Create Teams automatically
- Add owners in bulk
- Manage class teams (G8, etc.)
- Add channels
- Delete Teams

---

## 5. SSH Windows Lab Automation Tool

📄 `ssh_windows_lab.py`

### Features:
- Remote SSH into Windows PCs
- Execute firewall rules via netsh
- Multi-PC automation (10.0.8.x range)
- lab management automation

---

## 6. SSH ZIP Deployment Tool

📄 `ssh_zip_deployer.py`

### Features:
- Transfers ZIP files via SSH
- Extracts ZIP in memory
- Supports Windows & Linux
- Multi-host deployment

---

## 7. Server Health Check Tool (PowerShell)

📄 `ServerHealthCheck.ps1`

### Features:
- Remote server monitoring
- CPU, RAM, Disk usage
- Process monitoring
- Service status tracking
- WinRM-based execution

---

## 8. API Invoice Scraper & Downloader

📄 `api_scraper.py`

### Features:
- Fetches invoice data from REST API
- Downloads PDFs automatically
- Organizes files by grade
- Structured file naming
- Bulk data extraction

---

# 📂 Suggested Folder Structure

```bash
automation-toolkit/
│
├── attendance-system/
│   ├── frontend/
│   ├── backend/
│
├── biometric-fetcher/
│   └── zk_attendance_fetcher.py
│
├── encryption-tool/
│   └── secure_file_encryptor.py
│
├── teams-automation/
│   ├── Add-Owner-To-All-G8-Classes.ps1
│   ├── Create-Teams.ps1
│   ├── Add-Channels.ps1
│   └── Delete-Teams.ps1
│
├── ssh-lab-automation/
│   └── ssh_windows_lab.py
│
├── ssh-zip-deployer/
│   └── ssh_zip_deployer.py
│
├── server-monitoring/
│   └── ServerHealthCheck.ps1
│
├── api-scraper/
│   └── scraper.py
│
└── README.md
```

---

# ⚙️ Requirements

## Python Modules

```bash
pip install paramiko
pip install requests
pip install pandas
pip install openpyxl
pip install cryptography
pip install zk
```

---

## PowerShell Modules

```powershell
Install-Module MicrosoftTeams
```

---

# 🧠 Key Capabilities

## Automation Coverage

✔ IT Infrastructure Automation  
✔ School ICT Lab Management  
✔ Biometric Attendance Systems  
✔ Cloud/Server Monitoring  
✔ API Data Extraction  
✔ Secure File Encryption  
✔ Microsoft Teams Administration  

---

# 🔐 Security Notes

⚠ Important:

- Do NOT store passwords in code in production
- Use SSH keys instead of passwords
- Protect API keys and tokens
- Restrict network access for lab scripts
- Ensure admin approval before running system scripts

---

# 🚀 Use Cases

- School ICT Lab automation
- Enterprise IT administration
- Server monitoring dashboards
- Bulk file deployment systems
- Attendance tracking systems
- Data scraping & reporting pipelines
- Cloud / hybrid infrastructure management

---

# 📈 Future Improvements

## 1. Central Dashboard

Build a unified UI to:

- Monitor servers
- Trigger scripts
- View logs

---

## 2. Logging System

Replace prints with centralized logging:

- JSON logs
- Database logs
- Elastic Stack integration

---

## 3. Web API Layer

Expose scripts via:

- Flask / FastAPI backend
- REST endpoints

---

## 4. Authentication System

Add:

- Role-based access control
- Admin/user permissions

---

## 5. Containerization

Deploy using:

- Docker
- Kubernetes

---

## 6. Scheduling System

Automate tasks via:

- Cron jobs
- Windows Task Scheduler

---

# 👨‍💻 Author

A full-stack automation ecosystem combining:

- Networking
- Systems engineering
- Security
- Data engineering
- DevOps tooling

Built for real-world IT infrastructure and educational environments.
