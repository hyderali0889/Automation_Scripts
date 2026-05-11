import paramiko
import os

def delete_files_ssh(remote_host, remote_port, username, password, is_windows=False):
    try:
        # Initialize SSH client
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        
        # Connect to the remote host
        print(f"Connecting to {remote_host}:{remote_port} as {username}...")
        ssh.connect(remote_host, port=remote_port, username=username, password=password)
        
        if is_windows:
            # Windows: Delete from drives C:, D:, E: and user folders
            drives = ["D:\\", "E:\\"]
            user_folders = [
                "C:\\Users\\Morning\\Downloads",
                "C:\\Users\\Morning\\Documents",
                "C:\\Users\\Morning\\Desktop",
                "C:\\Users\\Morning\\Pictures",
                "C:\\Users\\Morning\\Videos",
                 "C:\\Users\\Afternoon\\Downloads",
                "C:\\Users\\Afternoon\\Documents",
                "C:\\Users\\Afternoon\\Desktop",
                "C:\\Users\\Afternoon\\Pictures",
                "C:\\Users\\Afternoon\\Videos",
            ]
            
            # Delete from drives
            for drive in drives:
                print(f"Deleting all files from {drive} on {remote_host}...")
                stdin, stdout, stderr = ssh.exec_command(f"del /s /q /f \"{drive}*.*\"")
                error = stderr.read().decode()
                if error:
                    print(f"Error deleting files from {drive}: {error}")
                else:
                    print(f"Deleted files from {drive}")
                
                # Delete directories
                stdin, stdout, stderr = ssh.exec_command(f"rd /s /q \"{drive}\"")
                error = stderr.read().decode()
                if error and "dir is not empty" not in error.lower():
                    print(f"Error deleting directories from {drive}: {error}")
            
            # Delete from user folders
            for folder in user_folders:
                print(f"Deleting contents of {folder} on {remote_host}...")
                stdin, stdout, stderr = ssh.exec_command(f"del /s /q /f \"{folder}\\*.*\"")
                error = stderr.read().decode()
                if error:
                    print(f"Error deleting files from {folder}: {error}")
                else:
                    print(f"Deleted files from {folder}")
                
                stdin, stdout, stderr = ssh.exec_command(f"rd /s /q \"{folder}\"")
                error = stderr.read().decode()
                if error and "dir is not empty" not in error.lower():
                    print(f"Error deleting directories from {folder}: {error}")
        
        else:
            # Unix: Delete from /home/admin (or /Users/Admin) and user folders
            user_home = f"/home/{username.lower()}" if username.lower() != "admin" else "/Users/Admin"
            user_folders = [
                f"{user_home}/Downloads",
                f"{user_home}/Documents",
                f"{user_home}/Desktop",
                f"{user_home}/Pictures",
                f"{user_home}/Videos"
            ]
            
            # Delete from root-level directories (approximating drives)
            print(f"Deleting files from {user_home} on {remote_host}...")
            stdin, stdout, stderr = ssh.exec_command(f"rm -rf {user_home}/*")
            error = stderr.read().decode()
            if error:
                print(f"Error deleting files from {user_home}: {error}")
            else:
                print(f"Deleted files from {user_home}")
            
            # Ensure user folders are recreated if deleted
            for folder in user_folders:
                print(f"Deleting contents of {folder} on {remote_host}...")
                stdin, stdout, stderr = ssh.exec_command(f"rm -rf {folder}/*")
                error = stderr.read().decode()
                if error:
                    print(f"Error deleting files from {folder}: {error}")
                else:
                    print(f"Deleted files from {folder}")
        
        print(f"Data deletion completed on {remote_host}")
        ssh.close()
        return True
        
    except paramiko.AuthenticationException:
        print(f"Authentication failed for {remote_host}. Check username and password.")
        return False
    except paramiko.SSHException as e:
        print(f"SSH error for {remote_host}: {e}")
        return False
    except Exception as e:
        print(f"An unexpected error occurred for {remote_host}: {e}")
        return False
    finally:
        try:
            ssh.close()
        except:
            pass

# Configuration
pcs=[]

for i in range (38,39):
    pc= {
            "host": f"10.0.8.{i+1}",  # Replace with PC1's IP or hostname
            "port": 22,
            "username": "",  # Replace with PC1's SSH username
            "password": "", 
            "is_windows": True
        },
    pcs.append(pc)

# Delete data on each remote host
for host_info in pcs:
    success = delete_files_ssh(
        host_info[0]["host"],
        host_info[0]["port"],
        host_info[0]["username"],
        host_info[0]["password"],
        host_info[0]["is_windows"]
    )
    if not success:
        print(f"Data deletion on {host_info[0]['host']} failed.")
    else:
        print(f"Data deletion on {host_info[0]['host']} completed successfully.")