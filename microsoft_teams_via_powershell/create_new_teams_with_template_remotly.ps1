# # 1. Connect (run once)
 Connect-MicrosoftTeams


$data = @{

    data1 = @{
        name    = @("", "", "Public")           # Add the base name of your team here, your email domain, and visibility (Public or Private)
        owners  = @("")           # Add Owners Here 
        members = @(
            # Add members here
        )
    }

# Add more teams here if you want, just copy and paste the block above and change the name of the key (data1) and the values inside
    }
 


foreach ($group in $data.Keys) {                  
    $Classname    = $data.$group.name[0]  
    $Owner =    $data.$group.owners[0]
    $Domain = $data.$group.name[2]    
    $members     = $data.$group.members
   
 Write-Host "The Class is  $Classname and owner is $Owner and it's domain is $Domain" -ForegroundColor Blue




$Team = New-Team -DisplayName   $Classname `
             -MailNickname  $Classname `
             -Owner         $Owner `
             -Template      "EDU_Class"

foreach ($User in $members) {
   
    Add-TeamUser -GroupId $Team.GroupId -User $User
    # Set-Team -GroupId $Team.GroupId -Classification "EduClass" -Template "EDU_Class"
    Write-Host "Added $User" -ForegroundColor Magenta
}

Write-Host "Team created and all members added!" -ForegroundColor Green

}