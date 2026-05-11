# Secure File Encryptor

A secure file encryption and decryption tool built with Python using:

- AES-256-GCM encryption
- PBKDF2-HMAC-SHA256 key derivation
- Random salts and nonces
- Password-based encryption

This application allows users to securely encrypt and decrypt files using a password.

---

# Features

## AES-256-GCM Encryption

Uses modern authenticated encryption:

- AES-256 for confidentiality
- GCM mode for integrity/authentication

Benefits:
- Strong military-grade encryption
- Detects tampering automatically
- Secure against modern attacks

---

# Security Features

## Password-Based Key Derivation

Uses:

```text
PBKDF2-HMAC-SHA256
```

with:

```text
600,000 iterations
```

to slow down brute-force attacks.

---

## Random Salt Generation

Every encrypted file uses a unique:

```text
16-byte random salt
```

This prevents rainbow table attacks.

---

## Random Nonce Generation

Each encryption operation generates a:

```text
12-byte random nonce
```

Required for secure AES-GCM encryption.

---

# Project Structure

```bash
secure-file-encryptor/
│
├── secure_file_encryptor.py
├── requirements.txt
└── README.md
```

---

# Requirements

## Python Version

```text
Python 3.6+
```

Recommended:

```text
Python 3.10+
```

---

# Installation

## 1. Clone or Download Project

```bash
git clone <repository-url>
cd secure-file-encryptor
```

---

## 2. Install Dependencies

```bash
pip install cryptography
```

Or create a requirements file:

```text
cryptography
```

Then install:

```bash
pip install -r requirements.txt
```

---

# How It Works

The encrypted file format contains:

```text
[ SALT ][ NONCE ][ ENCRYPTED DATA ]
```

### Structure

| Component | Size |
|---|---|
| Salt | 16 bytes |
| Nonce | 12 bytes |
| Ciphertext | Remaining bytes |

---

# Usage

## Run the Program

```bash
python secure_file_encryptor.py
```

You will see:

```text
Secure File Encryptor (AES-256-GCM)

1. Encrypt a file
2. Decrypt a file
```

---

# Encrypting a File

## Step 1

Choose:

```text
1
```

---

## Step 2

Enter the file path:

```text
Enter file to encrypt:
```

Example:

```text
C:\Users\Admin\Documents\report.docx
```

---

## Step 3

Enter an encryption password.

The password input is hidden for security.

---

## Result

Encrypted file example:

```text
report.docx.pdf
```

---

# Decrypting a File

## Step 1

Choose:

```text
2
```

---

## Step 2

Enter encrypted file path.

Example:

```text
report.docx.pdf
```

---

## Step 3

Enter the correct password.

---

## Result

Original file is restored.

---

# Encryption Workflow

## Encryption Process

1. User enters password
2. Random salt generated
3. Encryption key derived using PBKDF2
4. Random nonce generated
5. File encrypted using AES-256-GCM
6. Salt + nonce + ciphertext saved

---

## Decryption Process

1. Read salt from file
2. Read nonce from file
3. Derive key using password
4. Attempt AES-GCM decryption
5. Validate authentication tag
6. Restore original file

---

# Example

## Encrypt

```bash
python secure_file_encryptor.py
```

Output:

```text
Choose (1 or 2): 1
Enter file to encrypt: secret.txt
Enter encryption password:
Encrypted: secret.txt → secret.txt.pdf
```

---

## Decrypt

```bash
python secure_file_encryptor.py
```

Output:

```text
Choose (1 or 2): 2
Enter file to decrypt: secret.txt.pdf
Enter decryption password:
Decrypted: secret.txt.pdf → secret.txt
```

---

# Error Handling

The program detects:

- Wrong passwords
- Corrupted files
- Missing files
- Empty passwords
- Invalid file formats

---

# Security Notes

## Important

- If you lose the password, the file cannot be recovered.
- AES-GCM provides tamper detection.
- Each encryption uses a unique salt and nonce.

---

# Recommended Improvements

Future enhancements could include:

- GUI version using Tkinter or PyQt
- Drag-and-drop support
- Folder encryption
- Multi-file encryption
- Compression before encryption
- Secure file wiping
- Custom output extensions
- Progress bars
- Password strength checker

---

# Technologies Used

- Python
- Cryptography Library
- AES-256-GCM
- PBKDF2-HMAC-SHA256

---

# License

This project is for educational and security learning purposes.

---

# Disclaimer

Use responsibly.

Always keep backups of important files before encryption.



```
Created By Hayder Ali
```