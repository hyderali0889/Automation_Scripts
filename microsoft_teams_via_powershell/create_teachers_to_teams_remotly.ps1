# PowerShell script to generate commands for adding teachers (email addresses) to classes
# based on their assigned sections.
# The class naming template is: G<Grade>-<SectionLetter>-Girls-or-Boys-AN-or-Mor-2025-26
# Example: G3-N-Girls-or-Boys-AN-or-Mor-2025-26
param(
    [string]$DefaultGender = "",        # Change this
    [string]$DefaultShift = "",
    [string]$AcademicYear = "2025-26",
    [switch]$Execute  # Toggle to actually run Add-TeamUser
)


Connect-MicrosoftTeams



$emailSections = @{
    # Add email addresses and their corresponding sections here
    # Example:
    
}



foreach ($email in $emailSections.Keys) {
    $sections = $emailSections[$email] | Sort-Object -Unique  # Dedupe
    foreach ($sec in $sections) {
        if ($sec -match '^(\d+)-([A-Z]+)$') {
            $grade = $matches[1]
            $letter = $matches[2]
            $className = "G$grade-$letter-$DefaultGender-$DefaultShift-$AcademicYear"
            
            if ($Execute) {
                try {
                    $team = Get-Team -DisplayName $className -ErrorAction Stop
                    Add-TeamUser -GroupId $team.GroupId -User $email -Role Owner -ErrorAction SilentlyContinue
                    Write-Output "SUCCESS: Added $email to $className"
                } catch {
                    Write-Error "Failed for $email -> $className : $($_.Exception.Message)"
                }
            } else {
                Write-Output "DRY-RUN: Add-UserToGroup -Email $email -GroupName `"$className`""
            }
        } elseif ($sec -eq "SGW") {
            Write-Output "Skipping special: SGW for $email"
        } else {
            Write-Warning "Invalid section '$sec' for $email - skipping"
        }
    }
}