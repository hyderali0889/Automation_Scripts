# SSH ZIP File Deployment Tool

A Python automation script that securely transfers and extracts **ZIP files over SSH** to multiple remote machines using `paramiko`.

This tool is designed for:

- Mass file deployment
- Lab/IT classroom setups
- Server configuration distribution
- Automated network file delivery

---

# Features

## Secure SSH Transfer

Uses:

```text
paramiko (SSH + SFTP)
```

to securely connect to remote systems.

---

## ZIP Extraction on Remote Machines

Instead of copying raw ZIP files, the script:

- Reads ZIP locally
- Extracts contents in memory
- Transfers individual files
- Preserves directory structure

---

## Multi-PC Support

Supports sending files to multiple machines:

```python
pcs = [
    {"host": "10.0.8.39"},
    {"host": "10.0.8.40"}
]
```

---

## Windows & Linux Support

Handles both environments:

| OS | Behavior |
|----|--------|
| Windows | Uses `mkdir` with escaped paths |
| Linux | Uses `mkdir -p` |

---

# Project Structure

```bash
ssh-zip-deployer/
│
├── deploy.py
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

## Step 1: SSH Connection

The script connects using:

```python
ssh.connect(host, port, username, password)
```

---

## Step 2: Open SFTP Session

```python
sftp = ssh.open_sftp()
```

Used for file transfer and validation.

---

## Step 3: Read ZIP File

The ZIP is processed in memory:

```python
zipfile.ZipFile(local_path, 'r')
```

---

## Step 4: Extract & Transfer Files

For each file:

- Read from ZIP
- Create remote directories if needed
- Upload via SFTP
- Verify file existence

---

## Step 5: Cleanup

Closes:

- SFTP connection
- SSH session

---

# Configuration

## Local File Path

```python
local_path = r"E:\Others\Network_Files\a.zip"
```

---

## Remote Machines

Example:

```python
pcs = [
    {
        "host": "10.0.8.39",
        "port": 22,
        "username": "admin",
        "password": "password123",
        "path": "C:\\Users\\Morning\\Documents"
    }
]
```

---

# Execution Flow

```text
Start
 ↓
Check local ZIP
 ↓
Loop through PCs
 ↓
Connect via SSH
 ↓
Create directories
 ↓
Extract ZIP
 ↓
Upload files
 ↓
Verify transfer
 ↓
Close connection
```

---

# Output Example

```text
Connecting to 10.0.8.39:22 as admin...
Base directory already exists
Transferring config.txt...
Verified: File exists
Transfer completed successfully.
```

---

# Key Features Explained

## 1. In-Memory ZIP Handling

No temporary extraction on disk:

✔ Faster  
✔ Safer  
✔ Cleaner  

---

## 2. Automatic Directory Creation

If folder doesn't exist:

```bash
mkdir -p /path/to/dir
```

or Windows equivalent.

---

## 3. File Verification

After upload:

```python
sftp.stat(remote_file_path)
```

Ensures file integrity.

---

## 4. Error Handling

Handles:

- Authentication failures
- SSH connection issues
- Invalid ZIP files
- Missing local file
- Transfer failures

---

# Security Notes

⚠ Important:

- Do NOT hardcode passwords in production
- Use SSH keys instead of passwords when possible
- Restrict SSH access to trusted IP ranges
- Avoid exposing port 22 publicly

---

# Recommended Improvements

## 1. SSH Key Authentication (Best Practice)

Replace password login:

```python
ssh.connect(host, username=user, key_filename="id_rsa")
```

---

## 2. Parallel Transfers

Use threading for speed:

- `concurrent.futures`
- multiprocessing

---

## 3. Progress Tracking

Add file transfer progress bars.

---

## 4. Logging System

Replace prints with:

```python
logging module
```

---

## 5. Retry Mechanism

Retry failed hosts automatically.

---

## 6. Config File Support

Move PCs list to:

```json
config.json
```

---

# Common Issues

## SSH Connection Refused

Check:

- Firewall rules
- SSH service running
- Port 22 open

---

## Permission Denied

Check:

- Username/password
- Folder write permissions

---

## ZIP Errors

Ensure:

- File is valid ZIP
- Not corrupted during transfer

---

# Technologies Used

- Python
- Paramiko (SSH/SFTP)
- ZipFile module
- OS utilities

---

# Use Cases

- School lab software deployment
- IT system provisioning
- Bulk configuration updates
- Remote file distribution

---

# Author

SSH-based Automated ZIP Deployment Tool for network systems administration.

```
Created By Hayder Ali
```
