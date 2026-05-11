# =========================================
# PowerShell Remote Server Health Check
# Save as: ServerHealthCheck.ps1
# =========================================

# Ask for server name or IP
$Server = Read-Host "Enter Server Name or IP"

# Ask for credentials
$Credential = Get-Credential

# Test connection first
Write-Host "`nChecking connectivity to $Server ..." -ForegroundColor Cyan

if (Test-Connection -ComputerName $Server -Count 2 -Quiet) {

    Write-Host "Server is reachable.`n" -ForegroundColor Green

    # Run remote commands
    Invoke-Command -ComputerName $Server -Credential $Credential -ScriptBlock {

        Write-Host "==================================="
        Write-Host " SERVER HEALTH REPORT"
        Write-Host "==================================="
        Write-Host ""

        # Hostname
        Write-Host "Hostname:" -ForegroundColor Yellow
        hostname
        Write-Host ""

        # Uptime
        Write-Host "System Uptime:" -ForegroundColor Yellow
        $os = Get-CimInstance Win32_OperatingSystem
        $uptime = (Get-Date) - $os.LastBootUpTime
        "{0:dd} Days {0:hh} Hours {0:mm} Minutes" -f $uptime
        Write-Host ""

        # CPU Usage
        Write-Host "CPU Usage:" -ForegroundColor Yellow
        $cpu = Get-Counter '\Processor(_Total)\% Processor Time'
        [math]::Round($cpu.CounterSamples.CookedValue,2).ToString() + "%"
        Write-Host ""

        # Memory Usage
        Write-Host "Memory Usage:" -ForegroundColor Yellow
        $totalRAM = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB,2)
        $freeRAM = [math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory / 1MB,2)
        $usedRAM = [math]::Round($totalRAM - $freeRAM,2)

        "Total RAM : $totalRAM GB"
        "Used RAM  : $usedRAM GB"
        "Free RAM  : $freeRAM GB"
        Write-Host ""

        # Disk Usage
        Write-Host "Disk Space:" -ForegroundColor Yellow
        Get-PSDrive -PSProvider FileSystem | Select-Object `
            Name,
            @{Name="Used(GB)";Expression={[math]::Round(($_.Used/1GB),2)}},
            @{Name="Free(GB)";Expression={[math]::Round(($_.Free/1GB),2)}}
        Write-Host ""

        # Top 5 Processes by CPU
        Write-Host "Top Processes by CPU:" -ForegroundColor Yellow
        Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name,CPU,Id
        Write-Host ""

        # Running Services
        Write-Host "Important Services Status:" -ForegroundColor Yellow
        Get-Service | Where-Object {
            $_.Status -eq 'Running'
        } | Select-Object -First 10 Name,Status
        Write-Host ""

        Write-Host "==================================="
        Write-Host " HEALTH CHECK COMPLETED"
        Write-Host "==================================="

    }

} else {

    Write-Host "Server is NOT reachable." -ForegroundColor Red

}