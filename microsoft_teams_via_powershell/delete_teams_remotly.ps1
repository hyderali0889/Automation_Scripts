# Bulk delete Teams matching pattern (legacy MicrosoftTeams module)
Import-Module MicrosoftTeams
Connect-MicrosoftTeams
# ^Grade-2-[A-Z]-(Boys|Girls)-(Mor|An)$
# "Grade-1-[N-V]-An$"


Get-Team | Where-Object { $_.DisplayName -match  "" } | ForEach-Object {                # <-- CHANGE THIS IF YOUR CLASSES HAVE A DIFFERENT NAMING CONVENTION
    Remove-Team -GroupId $_.GroupId -ErrorAction SilentlyContinue
}

Disconnect-MicrosoftTeams