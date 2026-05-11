# PowerShell Remote Server Health Check Tool

A PowerShell-based remote monitoring script that connects to Windows servers using **PowerShell Remoting (WinRM)** and generates a real-time **server health report**.

This tool helps system administrators quickly inspect:

- CPU usage
- Memory usage
- Disk space
- System uptime
- Running processes
- Active services

---

# Features

## Remote Server Monitoring

Connects securely to remote machines using:

```powershell
Invoke-Command
```

with credential-based authentication.

---

## Automated Health Report

Displays a structured report including:

- Hostname
- System uptime
- CPU usage
- RAM usage
- Disk usage
- Top processes
- Running services

---

## Real-Time Execution

Runs live commands directly on the remote server:

- No agents required
- Uses built-in Windows PowerShell Remoting

---

## Interactive Input

User is prompted for:

- Server IP / hostname
- Credentials (Get-Credential)

---

# Requirements

## Prerequisites

### Enable PowerShell Remoting on target server

Run on remote machine:

```powershell
Enable-PSRemoting -Force
```

---

## Network Requirements

Ensure:

- WinRM is enabled
- Port 5985 (HTTP) or 5986 (HTTPS) is open
- Firewall allows remote access

---

## Execution Policy (if needed)

```powershell
Set-ExecutionPolicy RemoteSigned
```

---

# How It Works

## Step 1: Input Server Details

```powershell
$Server = Read-Host "Enter Server Name or IP"
$Credential = Get-Credential
```

---

## Step 2: Connectivity Check

Uses ICMP ping:

```powershell
Test-Connection
```

If unreachable:

```text
Server is NOT reachable
```

---

## Step 3: Remote Execution

Runs health commands via:

```powershell
Invoke-Command -ComputerName $Server
```

---

# Health Metrics Explained

## 1. Hostname

Displays server identity:

```powershell
hostname
```

---

## 2. System Uptime

Calculates time since last reboot:

```powershell
(Get-Date) - $os.LastBootUpTime
```

---

## 3. CPU Usage

Uses performance counters:

```powershell
\Processor(_Total)\% Processor Time
```

---

## 4. Memory Usage

Retrieves:

- Total RAM
- Free RAM
- Used RAM (calculated)

---

## 5. Disk Usage

Shows all drives:

```powershell
Get-PSDrive -PSProvider FileSystem
```

---

## 6. Top CPU Processes

Displays top 5 CPU-heavy processes:

```powershell
Get-Process | Sort-Object CPU -Descending
```

---

## 7. Running Services

Lists active services:

```powershell
Get-Service | Where Status -eq "Running"
```

---

# Usage

## Run Script

```powershell
.\ServerHealthCheck.ps1
```

---

## Example Output

```text
Enter Server Name or IP: 10.0.0.5

Checking connectivity to 10.0.0.5 ...
Server is reachable.

SERVER HEALTH REPORT

Hostname:
SERVER01

System Uptime:
03 Days 04 Hours 22 Minutes

CPU Usage:
12.34%

Memory Usage:
Total RAM : 16 GB
Used RAM  : 10 GB
Free RAM  : 6 GB

Disk Space:
C:  Used(GB): 120  Free(GB): 80

Top Processes by CPU:
chrome  1200  4520
svchost  900   1120

HEALTH CHECK COMPLETED
```

---

# Security Notes

⚠ Important:

- Always use strong admin credentials
- Avoid exposing WinRM to public networks
- Prefer HTTPS (5986) in production
- Limit access using firewall rules

---

# Troubleshooting

## Issue: Access Denied

Fix:

```powershell
Add user to Remote Management Users group
```

---

## Issue: WinRM Not Working

Fix:

```powershell
winrm quickconfig
```

---

## Issue: Connection Timeout

Check:

- Firewall rules
- IP reachability
- WinRM service running

---

# Improvements

## 1. Export Report to File

Add CSV/HTML export:

```powershell
Export-Csv health.csv
```

---

## 2. Multi-Server Monitoring

Extend to arrays:

```powershell
$Servers = @("10.0.0.1","10.0.0.2")
```

---

## 3. HTML Dashboard

Convert output into web-based report.

---

## 4. Scheduled Monitoring

Run using:

- Task Scheduler
- Azure Automation
- Jenkins

---

## 5. Email Alerts

Send alerts for:

- High CPU usage
- Low disk space
- Server downtime

---

# Technologies Used

- PowerShell
- WinRM (Windows Remote Management)
- WMI / CIM
- Performance Counters

---

# Use Cases

- IT infrastructure monitoring
- Server health audits
- Helpdesk diagnostics
- Data center monitoring
- Automation scripts integration

---




Before using it, make sure PowerShell Remoting is enabled on the target server:

Run on the target server as Administrator:

```powershell
Enable-PSRemoting -Force
```

If connecting to a workgroup/non-domain machine:

```powershell
Set-Item WSMan:\localhost\Client\TrustedHosts -Value "*"
```

Run the script:

```powershell
.\ServerHealthCheck.ps1
```



# Author

PowerShell Remote Monitoring Utility for Windows Server Environments

```
Created By Hayder Ali
```