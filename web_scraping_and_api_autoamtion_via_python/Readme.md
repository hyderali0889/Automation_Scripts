# Web Scraping & API Automation Tool

A Python automation script for fetching **invoice data from a REST API** and downloading associated PDF files automatically.

This tool is designed for:

- Bulk data extraction from APIs
- Automated file downloads (PDF invoices)
- Structured data organization by class/grade
- Academic or enterprise record archiving

---

# Features

## API Data Fetching

Pulls invoice data from:

```text
GET /AccInvoiceFinalized/GetFinalizedInvoices
```

Supports query parameters such as:

- Class ID
- Section ID
- Fee Term ID
- Student filters
- Invoice ranges

---

## Automated File Downloading

For each record:

- Extracts `UploadURL`
- Downloads PDF file
- Saves locally in structured folders

---

## Organized Storage

Files are automatically stored by:

```text
Grade/
    ├── Student PDFs
```

---

## Smart File Naming

Each file is saved as:

```text
Serial-InternalStudentId-StudentName-TotalRecords.pdf
```

---

## Error Handling

Handles:

- API failures
- Missing fields
- Download errors
- Network issues
- File write errors

---

# Project Structure

```bash
api-scraper/
│
├── scraper.py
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
pip install requests
```

---

# How It Works

## Step 1: Loop Through API Requests

The script iterates:

```python
for i in range(20):
```

Each iteration represents:

- Different class
- Section
- Fee term

---

## Step 2: API Request

Calls:

```python
requests.get(url, params=params)
```

Returns JSON data.

---

## Step 3: Parse Response

Converts response:

```python
json.loads(response.text)
```

Extracts:

- Student ID
- Student Name
- Upload URL
- Grade

---

## Step 4: Create Directory Structure

Automatically creates folders:

```python
os.makedirs(save_directory)
```

Based on:

```text
Grade name
```

---

## Step 5: Download Files

Downloads PDF using streaming:

```python
response.iter_content(chunk_size=8192)
```

---

## Step 6: Save Files

Files stored locally as:

```text
Grade/filename.pdf
```

---

# API Configuration

## Base URL

```text
Base URL Here
```

---

## Query Parameters

| Parameter | Description |
|----------|-------------|
| classId | Class identifier |
| sectionId | Section identifier |
| feeTermId | Fee term |
| studentId | Optional student filter |
| type | Fixed value (1) |

---

# Output Example

```text
20 10234 John Doe https://server.com/file.pdf
Downloading: https://server.com/file.pdf
Saved as: Grade10/1-10234-John Doe-20.pdf
```

---

# Folder Output Structure

```bash
Grade10/
    1-10234-John Doe-20.pdf
    2-10235-Ali Khan-20.pdf

Grade11/
    1-11001-Sara Ahmed-15.pdf
```

---

# Error Handling

## API Errors

Handled using:

```python
response.raise_for_status()
```

---

## Download Failures

Catches:

- Network errors
- Broken links
- Timeouts

---

## File System Errors

Handles:

- Missing directories
- Permission issues

---

# Security Notes

⚠ Important:

- Do not expose API keys in code
- Use secure headers for authentication
- Avoid running against unauthorized systems
- Respect API rate limits

---

# Performance Notes

- Uses streaming downloads (`iter_content`)
- Avoids loading full files into memory
- Handles large PDF files efficiently

---

# Improvements

## 1. Add Authentication Layer

Support:

```text
Bearer Token / API Key
```

---

## 2. Parallel Downloads

Use:

- threading
- asyncio

---

## 3. Retry Mechanism

Retry failed downloads automatically.

---

## 4. Logging System

Replace prints with:

```python
logging module
```

---

## 5. Database Storage

Store metadata in:

- SQLite
- PostgreSQL

---

## 6. Progress Bar

Add:

- tqdm progress tracking

---

## 7. Config File Support

Move parameters to:

```json
config.json
```

---

# Use Cases

- School fee invoice archiving
- ERP data extraction
- Academic record management
- Automated report collection
- Data migration systems

---

# Technologies Used

- Python
- Requests library
- JSON parsing
- OS file handling

---

# Author

Automated API Scraper & Document Downloader for structured data extraction systems.



```
Created By Hayder Ali
```