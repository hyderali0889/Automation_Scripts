# ================================================
# Add-Owner-To-All-G8-Classes.ps1
# Finds all Class teams starting with "G8" and adds owner(s)
# ================================================

Connect-MicrosoftTeams

# ←←←←←←←←←←←←←←←  CHANGE THIS TO THE OWNER(S) YOU WANT TO ADD  ←←←←←←←←←←←←←←←
$NewOwners = @(
 # Add Owners Here
)

Write-Host "Searching for Class teams starting with 'G8' ..." -ForegroundColor Cyan

 


$G8Classes = Get-Team | Where-Object {
    $_.DisplayName -match ''       # <-- CHANGE THIS IF YOUR CLASSES HAVE A DIFFERENT NAMING CONVENTION
} | Sort-Object DisplayName

if ($G8Classes.Count -eq 0) {
    Write-Host "No $(G8Classes.DisplayName) Class teams found." -ForegroundColor Yellow
    return
}

Write-Host "Found $($G8Classes.Count) G8 teams. Adding owner(s)..." -ForegroundColor Green

foreach ($Team in $G8Classes) {
    Write-Host "`n► $($Team.DisplayName)  ($($Team.GroupId))" -ForegroundColor White

    foreach ($OwnerUPN in $NewOwners) {
        try {
            # Check if the user is already an owner
            $Current = Get-TeamUser -GroupId $Team.GroupId | Where-Object { $_.User -eq $OwnerUPN }

            if ($Current.Role -contains "Owner") {
                Write-Host "   → $OwnerUPN is already an owner" -ForegroundColor Gray
            }
            else {
                # ←←←← THIS IS THE CORRECT SYNTAX NOW ←←←←
                Add-TeamUser -GroupId $Team.GroupId -User $OwnerUPN -Role Owner
                Write-Host "   → $OwnerUPN added as owner" -ForegroundColor Green
            }
        }
        catch {
            Write-Host "   → FAILED $OwnerUPN : $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

Write-Host "`nFinished! $($NewOwners -join ', ') added to $($G8Classes.Count) G8 classes." -ForegroundColor Cyan