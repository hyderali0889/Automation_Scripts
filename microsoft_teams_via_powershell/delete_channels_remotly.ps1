# PowerShell Script to Delete ALL Non-General Channels in Matching Microsoft Teams
# Requirements: MicrosoftTeams PowerShell module
# Note: The "General" channel is protected and cannot be deleted (automatically skipped).
# All other channels will be deleted (soft-deleted, recoverable for ~21 days).

Connect-MicrosoftTeams

Write-Host "Retrieving ALL teams..." -ForegroundColor Cyan
$allTeams = Get-Team

# Updated to match your new team name pattern
$classTeams = $allTeams | Where-Object { $_.DisplayName -imatch '' } | Sort-Object DisplayName              # <-- CHANGE THIS IF YOUR CLASSES HAVE A DIFFERENT NAMING CONVENTION

if ($classTeams.Count -eq 0) {
    Write-Warning "No matching teams found."
    exit
}

Write-Host "Found $($classTeams.Count) teams. Deleting all non-General channels..." -ForegroundColor Green

foreach ($team in $classTeams) {
    Write-Host "Processing team: $($team.DisplayName)" -ForegroundColor Magenta

    # Get all channels in the current team
    $channels = Get-TeamChannel -GroupId $team.GroupId

    foreach ($channel in $channels) {
        if ($channel.DisplayName -eq "General") {
            Write-Host " Skipping protected 'General' channel" -ForegroundColor Yellow
            continue
        }

        try {
            Write-Host " Deleting: $($channel.DisplayName)" -ForegroundColor Red
            Remove-TeamChannel -GroupId $team.GroupId -DisplayName $channel.DisplayName
        }
        catch {
            Write-Host " Failed to delete '$($channel.DisplayName)': $($_.Exception.Message)" -ForegroundColor Red
        }

        Start-Sleep -Milliseconds 300  # Throttle to avoid rate limiting
    }
}

Write-Host "Done! All non-General channels have been deleted in the matching teams." -ForegroundColor Cyan