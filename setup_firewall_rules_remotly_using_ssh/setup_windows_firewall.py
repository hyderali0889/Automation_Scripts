'''
 File to SSH into windows PCs and execute commands remotely
'''
import logging
import paramiko
#from typing import List, Dict

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class SSHClient:
    '''
    Connect to SSH
    '''
    def __init__(self, hostname: str, username: str, password: str, port: int = 22):
        """Initialize SSH client with connection parameters for password-based authentication."""
        self.hostname = hostname
        self.username = username
        self.password = password
        self.port = port
        self.client = paramiko.SSHClient()
        self.client.set_missing_host_key_policy(paramiko.AutoAddPolicy())

    def connect(self) -> bool:
        """Establish SSH connection to the remote host using password authentication."""
        try:
            print(f"Connecting to {self.hostname} with password authentication")
            self.client.connect(
                hostname=self.hostname,
                username=self.username,
                password=self.password,
                port=self.port
            )
            print(f"Connection established successfully to {self.hostname}")
            return True
        except Exception as e:
            print(f"Failed to connect to {self.hostname}: {str(e)}")
            return False

    def execute_command(self, command: str) -> tuple[str, str, int]:
        """Execute a command on the remote host."""
        try:
            _, stdout, stderr = self.client.exec_command(command)
            exit_status = stdout.channel.recv_exit_status()
            stdout_data = stdout.read().decode('utf-8')
            stderr_data = stderr.read().decode('utf-8')
            
            if exit_status == 0:
                print(f"Command '{command}' executed successfully on {self.hostname}")
            else:
                print(f"Command '{command}' failed on {self.hostname} with exit status {exit_status}")
                
            return stdout_data, stderr_data, exit_status
        except Exception as e:
            print(f"Error executing command '{command}' on {self.hostname}: {str(e)}")
            return "", str(e), -1

    def close(self):
        """Close the SSH connection."""
        try:
            self.client.close()
            print(f"SSH connection closed for {self.hostname}")
        except Exception as e:
            print(f"Error closing connection to {self.hostname}: {str(e)}")

def main():
    ''' Configuration for two PCs - replace with your own values
    '''
    pcs=[]

    for i in range (47):
        pc= {

                "hostname": f"10.0.8.{i+1}",  # Replace with PC1's IP or hostname
                "username": "",  # Replace with PC1's SSH username
                "password": "", 
            },
        pcs.append(pc)

    # Windows CMD commands to execute on both PCs
    commands = [
        'netsh advfirewall firewall add rule name="Allow HTTP" dir=in action=allow protocol=TCP localip=10.0.8.50-10.0.8.60 remoteip=10.0.8.50-10.0.8.60 enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow UDP" dir=in action=allow protocol=UDP enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow HTTP" dir=out action=allow protocol=TCP localip=10.0.8.50-10.0.8.60 remoteip=10.0.8.50-10.0.8.60 remoteport=80,443 enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow SNMP" dir=out action=allow protocol=UDP remoteport=161 enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow SSH Inbound" dir=in action=allow protocol=TCP localport=22 enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow SSH Outbound" dir=out action=allow protocol=TCP remoteport=22 enable=yes profile=any',
        'netsh advfirewall firewall add rule name="Allow TCP 9100 Inbound" dir=in action=allow protocol=TCP localport=9100 enable=yes profile=any', 
        'netsh advfirewall firewall add rule name="Allow TCP 9100 Outbound" dir=out action=allow protocol=TCP remoteport=9100 enable=yes profile=any',
        # Add more rules as needed

      
    ]

    # Loop through each PC configuration
    for pc in pcs:
        print(f"\n=== Processing PC: {pc[0]['hostname']} ===")              
        # Initialize SSH client for the current PC       
        ssh_client = SSHClient(
            hostname=pc[0]["hostname"],
            username=pc[0]["username"],
            password=pc[0]["password"]
            ) 
        try:
        # Connect to the PC
            if not ssh_client.connect():
                print(f"Skipping PC {pc['hostname']} due to connection failure")
                continue
        except Exception as e:
            print(f"Skipped at {e}")

        # Loop through each command for the current PC
        for cmd in commands:
            print(f"\nCommand: {cmd}")
            stdout, stderr, exit_status = ssh_client.execute_command(cmd)
            print(f"Exit Status: {exit_status}")
            if stdout:
                print(f"Output:\n{stdout}")
            if stderr:
                print(f"Error:\n{stderr}")

        # Close the connection
        ssh_client.close()

if __name__ == "__main__":
    main()