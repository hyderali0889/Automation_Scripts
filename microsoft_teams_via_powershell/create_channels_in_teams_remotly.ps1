# Connect to Microsoft Teams
Connect-MicrosoftTeams

# Subject channels
$subjectChannels = @(
    # Add channel names here
)

Write-Host "Retrieving all teams..." -ForegroundColor Cyan
$allTeams = Get-Team

# Filter for Grade 7 Girls Morning classes
$classTeams = $allTeams | Where-Object { $_.DisplayName -imatch '' } | Sort-Object DisplayName      # <-- CHANGE THIS IF YOUR CLASSES HAVE A DIFFERENT NAMING CONVENTION

if ($classTeams.Count -eq 0) {
    Write-Warning "No matching teams found."
    exit
}

Write-Host "Found $($classTeams.Count) teams. Creating channels..." -ForegroundColor Green

foreach ($team in $classTeams) {
    Write-Host "Processing: $($team.DisplayName)" -ForegroundColor Magenta

    foreach ($channelName in $subjectChannels) {
        try {
            $existing = Get-TeamChannel -GroupId $team.GroupId -DisplayName $channelName -ErrorAction SilentlyContinue

            if ($existing) {
                Write-Host "  '$channelName' exists – skipping." -ForegroundColor Gray
            } else {
               # New-TeamChannel -GroupId $team.GroupId -DisplayName $channelName -MembershipType Standard
                Write-Host "  Created: $channelName" -ForegroundColor Green
            }
        }
        catch {
            # FIXED: -- stops parameter parsing on the message
            Write-Host -- "  Failed to create '$channelName' in $($team.DisplayName): $($_.Exception.Message)" -ForegroundColor Red
        }

        Start-Sleep -Milliseconds 300
    }
}

Write-Host "Done!" -ForegroundColor Cyan