import paramiko
import os
import zipfile
import io

def transfer_file_ssh(local_path, remote_host, remote_port, username, password, remote_path, is_windows=False):
    # Verify local file exists
    if not os.path.exists(local_path):
        print(f"Local file not found: {local_path}")
        return False
    
    try:
        # Initialize SSH client
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        
        # Connect to the remote host
        print(f"Connecting to {remote_host}:{remote_port} as {username}...")
        ssh.connect(remote_host, port=remote_port, username=username, password=password)
        
        # Initialize SFTP client
        sftp = ssh.open_sftp()
        
        # Create remote base directory if it doesn't exist
        try:
            sftp.stat(remote_path)
            print(f"Base directory {remote_path} already exists on {remote_host}")
        except FileNotFoundError:
            print(f"Creating base directory {remote_path} on {remote_host}...")
            if is_windows:
                # Use Windows mkdir command
                stdin, stdout, stderr = ssh.exec_command(f"mkdir \"{remote_path.replace('/', '\\\\')}\"")
                error = stderr.read().decode()
                if error:
                    print(f"Failed to create base directory {remote_path} on {remote_host}: {error}")
                    return False
            else:
                # Use Unix mkdir command
                stdin, stdout, stderr = ssh.exec_command(f"mkdir -p \"{remote_path}\"")
                error = stderr.read().decode()
                if error:
                    print(f"Failed to create base directory {remote_path} on {remote_host}: {error}")
                    return False
        
        # Open and extract ZIP file in memory
        with zipfile.ZipFile(local_path, 'r') as zip_ref:
            for file_info in zip_ref.infolist():
                # Skip directories
                if file_info.is_dir():
                    continue
                
                # Get file data from ZIP
                file_data = zip_ref.read(file_info.filename)
                # Use correct path separator for remote OS
                remote_file_path = os.path.join(remote_path, file_info.filename)
                remote_file_path = remote_file_path.replace('\\', '/') if not is_windows else remote_file_path.replace('/', '\\')
                
                # Create any nested directories on remote
                remote_dir = os.path.dirname(remote_file_path)
                if remote_dir:
                    try:
                        sftp.stat(remote_dir)
                        print(f"Nested directory {remote_dir} already exists on {remote_host}")
                    except FileNotFoundError:
                        print(f"Creating nested directory {remote_dir} on {remote_host}...")
                        if is_windows:
                            stdin, stdout, stderr = ssh.exec_command(f"mkdir \"{remote_dir.replace('/', '\\\\')}\"")
                        else:
                            stdin, stdout, stderr = ssh.exec_command(f"mkdir -p \"{remote_dir}\"")
                        error = stderr.read().decode()
                        if error:
                            print(f"Failed to create nested directory {remote_dir} on {remote_host}: {error}")
                            return False
                
                # Transfer file data to remote (overwrites existing files)
                print(f"Transferring {file_info.filename} to {remote_file_path} on {remote_host}...")
                with sftp.file(remote_file_path, 'wb') as remote_file:
                    remote_file.write(file_data)
                
                # Verify remote file
                try:
                    sftp.stat(remote_file_path)
                    print(f"Verified: File exists at {remote_file_path} on {remote_host}")
                except FileNotFoundError:
                    print(f"Error: File not found at {remote_file_path} after transfer")
                    return False
        
        print(f"All files from {local_path} extracted and transferred to {remote_path} on {remote_host}")
        
        # Close SFTP and SSH connections
        sftp.close()
        ssh.close()
        return True
        
    except paramiko.AuthenticationException:
        print(f"Authentication failed for {remote_host}. Check username and password.")
        return False
    except paramiko.SSHException as e:
        print(f"SSH error for {remote_host}: {e}")
        return False
    except zipfile.BadZipFile:
        print(f"Error: {local_path} is not a valid ZIP file")
        return False
    except Exception as e:
        print(f"An unexpected error occurred for {remote_host}: {e}")
        return False
    finally:
        try:
            sftp.close()
        except:
            pass
        try:
            ssh.close()
        except:
            pass

        
# Configuration
local_path = r"E:\\Others\\Network_Files\\a.zip"  # Source file

pcs=[]

for i in range (38,39):
    pc= {
            "host": f"10.0.8.{i+1}",  # Replace with PC1's IP or hostname
            "port": 22,
            "username": "",  # Replace with PC1's SSH username
            "password": "",  # Replace with PC1's SSH password
            "path": "C:\\Users\\Morning\\Documents"
        },
    pcs.append(pc)


# Verify local file
if not os.path.exists(local_path):
    print(f"Local file not found: {local_path}")
else:
    # Transfer to each remote host
    for host_info in pcs:
        success = transfer_file_ssh(
            local_path,
            host_info[0]["host"],
            host_info[0]["port"],
            host_info[0]["username"],
            host_info[0]["password"],
            host_info[0]["path"]
        )
        if not success:
            print(f"Transfer to {host_info[0]['host']} failed.")
        else:
            print(f"Transfer to {host_info[0]['host']} completed successfully.")