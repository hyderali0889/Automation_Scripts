# 1. Connect (run once)
Connect-MicrosoftTeams

# 2. Create the new Team
# Define everything once at the top
$BaseName   = ""          # Add the base name of your team here
$Owner      = ""            # Add the email address of the owner here (can be yourself or someone else)
$Domain     = ""   # Change this if your email domain is different
$Visibility = "Public"                   # or "Private"


# Create the Team — look how clean it is now!
$Team = New-Team -DisplayName   $BaseName `
                 -MailNickname  $BaseName `
                 -Owner         $Owner `
                 -Visibility    $Visibility `

# 3. Add your 18 members (just replace these emails)
$Members = @(
# Add members here
)

# 4. Add them all (as Members)
foreach ($User in $Members) {
    Add-TeamUser -GroupId $Team.GroupId -User $User
    Write-Host "Added $User"
}

Write-Host "Team created and all members added!" -ForegroundColor Green

