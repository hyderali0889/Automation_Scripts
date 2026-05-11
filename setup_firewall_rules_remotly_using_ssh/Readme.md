# SSH Remote Command Execution Tool (Windows ICT Labs)

A Python automation tool designed to remotely connect to **Windows PCs** using SSH and execute administrative commands such as firewall configuration and system-level changes.

Built using:

- Paramiko (SSH client)
- Python logging system
- Batch-style Windows command execution via SSH

---

# Features

## Remote Windows Administration

Executes commands on multiple Windows machines over SSH:

- Firewall rule configuration
- Network port management
- Bulk system configuration

---

## Multi-PC Automation

Automatically loops through IP range:

```text
10.0.8.1 → 10.0.8.47
```

---

## Batch Command Execution

Runs multiple Windows `netsh` commands remotely:

- HTTP/HTTPS rules
- UDP rules
- SSH rules
- SNMP rules
- Printer ports (9100)

---

## Logging Support

Tracks:

- Connection status
- Command execution results
- Errors per machine

---

# Project Structure

```bash
ssh-lab-manager/
│
├── ssh_lab.py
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
pip install paramiko
```

---

# How It Works

## Step 1: Define PC List

Automatically generates IP range:

```python
for i in range(47):
    "10.0.8.{i+1}"
```

---

## Step 2: Connect via SSH

Uses:

```python
paramiko.SSHClient()
```

with password authentication.

---

## Step 3: Execute Commands

Runs Windows firewall rules via:

```powershell
netsh advfirewall firewall add rule ...
```

---

## Step 4: Close Connection

Ensures clean shutdown:

```python
ssh_client.close()
```

---

# Command Set Explained

## Firewall Rules Applied

### HTTP Access

```text
Allow TCP traffic (80, 443)
```

---

### UDP Traffic

```text
Allow all UDP inbound traffic
```

---

### SSH Access

```text
Port 22 inbound/outbound rules
```

---

### SNMP Monitoring

```text
UDP port 161
```

---

### Printer / Network Devices

```text
TCP port 9100
```

---

# Configuration Section

## PC Settings

```python
{
    "hostname": "10.0.8.x",
    "username": "",
    "password": ""
}
```

---

# Execution Flow

```text
Start
 ↓
Generate PC list
 ↓
Loop through PCs
 ↓
Connect via SSH
 ↓
Execute firewall commands
 ↓
Print results
 ↓
Close connection
```

---

# Example Output

```text
=== Processing PC: 10.0.8.12 ===
Connecting to 10.0.8.12 with password authentication
Connection established successfully

Command: netsh advfirewall firewall add rule ...
Command executed successfully
Exit Status: 0

SSH connection closed for 10.0.8.12
```

---

# Important Notes

## SSH on Windows Required

This script assumes:

- OpenSSH Server installed on Windows PCs
- SSH service running
- Port 22 open in firewall

---

## Administrator Permissions

Commands like `netsh` require:

- Administrator privileges on target PC

---

## Network Requirements

Ensure:

- All PCs are on same subnet (10.0.8.x)
- No VLAN restrictions blocking SSH

---

# Security Notes

⚠ Critical:

- Do NOT expose SSH (port 22) to public networks
- Use strong passwords or SSH keys instead
- Limit execution to trusted lab networks only
- Avoid storing credentials in plaintext

---

# Known Issues in Script (Important Fixes)

## 1. Incorrect List Structure

Current issue:

```python
pc = { ... },
pcs.append(pc)
```

✔ Fix:

Remove trailing comma:

```python
pc = {
    "hostname": f"10.0.8.{i+1}",
    "username": "",
    "password": ""
}
```

---

## 2. Wrong Dictionary Access

Incorrect:

```python
pc[0]["hostname"]
```

✔ Fix:

Use:

```python
pc["hostname"]
```

---

## 3. SSH Loop Issue

Ensure:

```python
for pc in pcs:
```

not indexed access.

---

# Recommended Improvements

## 1. SSH Key Authentication (Best Practice)

Replace passwords:

```python
key_filename="id_rsa"
```

---

## 2. Parallel Execution

Speed up deployment using:

- threading
- multiprocessing

---

## 3. Config File Support

Move PCs to JSON:

```json
pcs.json
```

---

## 4. Command Categories

Split commands into:

- Firewall rules
- Network config
- System commands

---

## 5. Retry System

Retry failed PCs automatically.

---

## 6. Execution Report Export

Save logs to:

```text
CSV / TXT / JSON
```

---

# Use Cases

- lab management
- Bulk firewall deployment
- Network security setup
- System administration automation

---

# Technologies Used

- Python
- Paramiko (SSH)
- Windows Netsh
- Logging module

---

# Author

Remote Windows ICT Lab Automation Tool using SSH and Python

```
Created By Hayder Ali
```