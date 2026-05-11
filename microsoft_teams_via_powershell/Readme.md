# Microsoft Teams Automation Suite (PowerShell)

A collection of PowerShell scripts to automate **Microsoft Teams administration** for educational and organizational environments.

This suite includes scripts for:

- Creating Teams (including Education Teams)
- Adding Channels
- Assigning Owners to multiple Teams
- Deleting Teams in bulk
- Managing Class Teams (G8 automation example included)

---

# Included Scripts

## 1. Add-Owner-To-All-G8-Classes.ps1

Automatically finds all **Class Teams starting with "G8"** and adds specified owners.

---

## 2. Create-Teams.ps1

Creates new Microsoft Teams (manual or bulk creation).

---

## 3. Create-Education-Teams.ps1

Creates structured **Education Class Teams** (e.g., G1–G12).

---

## 4. Add-Channels.ps1

Adds standard or custom channels to existing Teams.

---

## 5. Delete-Teams.ps1

Removes Teams in bulk based on:

- Name pattern
- Department
- Class grouping

---

# Requirements

## PowerShell Modules

Install required Microsoft Teams module:

```powershell
Install-Module MicrosoftTeams -Force
```

---

## Login Requirement

Before running scripts:

```powershell
Connect-MicrosoftTeams
```

You will be prompted to log in with admin credentials.

---

# General Setup

## Step 1: Open PowerShell as Administrator

---

## Step 2: Import Teams Module

```powershell
Import-Module MicrosoftTeams
```

---

## Step 3: Connect to Microsoft Teams

```powershell
Connect-MicrosoftTeams
```

---

# Script: Add Owner to G8 Class Teams

## Purpose

Automatically assigns owners to all Teams matching:

```text
G8*
```

---

## Configuration

Edit this section:

```powershell
$NewOwners = @(
    "teacher1@school.com",
    "teacher2@school.com"
)
```

---

## Team Filter Logic

Currently:

```powershell
$_.DisplayName -match ''
```

### Recommended Fix:

Update to:

```powershell
$_.DisplayName -match '^G8'
```

This ensures only G8 class teams are selected.

---

## How It Works

### Step 1: Fetch Teams

```powershell
Get-Team
```

---

### Step 2: Filter G8 Classes

```powershell
DisplayName starts with "G8"
```

---

### Step 3: Loop Through Teams

For each team:

- Check existing owners
- Add missing owners
- Handle errors gracefully

---

### Step 4: Assign Owner Role

```powershell
Add-TeamUser -Role Owner
```

---

# Usage

## Run Script

```powershell
.\Add-Owner-To-All-G8-Classes.ps1
```

---

## Output Example

```text
Searching for Class teams starting with 'G8' ...
Found 12 G8 teams. Adding owner(s)...

► G8-Math (group-id)
→ teacher1@school.com added as owner
→ teacher2@school.com is already an owner

Finished! 2 owners added to 12 G8 classes.
```

---

# Safety Features

- Prevents duplicate owner assignment
- Error handling per team
- Continues execution even if one team fails
- Logs success/failure per user

---

# Common Issues & Fixes

## Issue: No Teams Found

### Fix:
Check filter:

```powershell
$_.DisplayName -match '^G8'
```

---

## Issue: Access Denied

### Fix:
Ensure:

- You are Teams Admin or Global Admin
- You have permission to modify Teams

---

## Issue: Module Not Found

### Fix:

```powershell
Install-Module MicrosoftTeams -Force
```

---

# Recommended Improvements

## 1. Logging System

Export results to CSV:

```powershell
Export-Csv "TeamsLog.csv"
```

---

## 2. Dynamic Input

Replace static owners with input prompt:

```powershell
Read-Host "Enter owner UPN"
```

---

## 3. Dry Run Mode

Preview changes before applying:

```powershell
-WhatIf
```

---

## 4. Support Multiple Class Levels

Extend support:

- G1–G12
- Admin Teams
- Subject Teams

---

## 5. Central Config File

Store settings in:

```text
config.json
```

---

# Security Notes

- Only run with admin credentials
- Avoid sharing scripts with production credentials
- Audit changes regularly
- Limit owner assignments carefully

---

# Folder Structure

```bash
teams-automation/
│
├── Add-Owner-To-All-G8-Classes.ps1
├── Create-Teams.ps1
├── Create-Education-Teams.ps1
├── Add-Channels.ps1
├── Delete-Teams.ps1
└── README.md
```

---

# Technologies Used

- PowerShell
- Microsoft Teams PowerShell Module
- Microsoft Graph Backend (via Teams cmdlets)

---

# Author

Microsoft Teams Automation Toolkit for School/Enterprise Class Management


```
Created By Hayder Ali
```