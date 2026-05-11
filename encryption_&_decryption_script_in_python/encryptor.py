# secure_file_encryptor.py
# Python 3.6+ required

import os
from getpass import getpass
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes, ciphers
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import secrets

def derive_key(password: str, salt: bytes) -> bytes:
    """Derive a secure 256-bit key from password + salt"""
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=600_000,  # Very secure (2025 standard)
    )
    return kdf.derive(password.encode())

def encrypt_file(input_file: str, output_file: str = None): # type: ignore
    if not output_file:
        output_file = input_file + ".pdf"

    # Get password
    password = getpass("Enter encryption password: ")
    if not password:
        print("Password cannot be empty!")
        return

    # Generate random salt and nonce
    salt = secrets.token_bytes(16)
    nonce = secrets.token_bytes(12)  # GCM recommended size

    # Derive encryption key
    key = derive_key(password, salt)
    aesgcm = AESGCM(key)

    # Read original file
    with open(input_file, "rb") as f:
        plaintext = f.read()

    # Encrypt
    ciphertext = aesgcm.encrypt(nonce, plaintext, None)

    # Save: salt (16) + nonce (12) + ciphertext
    with open(output_file, "wb") as f:
        f.write(salt + nonce + ciphertext)

    print(f"Encrypted: {input_file} → {output_file}")

def decrypt_file(encrypted_file: str, output_file: str = None): # type: ignore
    if not output_file:
        if encrypted_file.endswith(".pdf"):
            output_file = encrypted_file[:-3]  # remove ".encrypted"
        else:
            output_file = encrypted_file + ".decrypted"

    password = getpass("Enter decryption password: ")

    with open(encrypted_file, "rb") as f:
        data = f.read()

    # Extract parts
    if len(data) < 28:
        print("File too small or corrupted.")
        return

    salt = data[:16]
    nonce = data[16:28]
    ciphertext = data[28:]

    # Derive key and decrypt
    key = derive_key(password, salt)
    aesgcm = AESGCM(key)

    try:
        plaintext = aesgcm.decrypt(nonce, ciphertext, None)
        with open(output_file, "wb") as f:
            f.write(plaintext)
        print(f"Decrypted: {encrypted_file} → {output_file}")
    except:
        print("Wrong password or file corrupted!")

# ——— Easy Menu ———
if __name__ == "__main__":
    print("Secure File Encryptor (AES-256-GCM)")
    print("1. Encrypt a file")
    print("2. Decrypt a file")

    choice = input("\nChoose (1 or 2): ").strip()

    if choice == "1":
        file_path = input("Enter file to encrypt: ").strip('"\'')
        if os.path.exists(file_path):
            encrypt_file(file_path)
        else:
            print("File not found!")
    elif choice == "2":
        file_path = input("Enter file to decrypt: ").strip('"\'')
        if os.path.exists(file_path):
            decrypt_file(file_path)
        else:
            print("File not found!")
    else:
        print("Invalid choice.")