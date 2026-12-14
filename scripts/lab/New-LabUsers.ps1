<#
.SYNOPSIS
    Bulk-creates Active Directory users for the homelab from a CSV file.

.DESCRIPTION
    Part of the "Mini company network" lab. For each row in the CSV it:
      - creates the department OU if it does not exist
      - creates the user with a random first-login password
      - adds the user to their department security group
      - writes a log and a password hand-off file
    Supports -WhatIf so the run can be checked before anything changes.

.EXAMPLE
    .\New-LabUsers.ps1 -CsvPath .\users.csv -Domain "lab.local" -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][ValidateScript({ Test-Path $_ })][string]$CsvPath,
    [string]$Domain = "lab.local",
    [string]$BaseOU = "Staff",
    [string]$LogPath = ".\New-LabUsers.log"
)

Import-Module ActiveDirectory -ErrorAction Stop
$domainDN = ($Domain.Split('.') | ForEach-Object { "DC=$_" }) -join ','
$baseDN   = "OU=$BaseOU,$domainDN"

function Write-Log([string]$Message, [string]$Level = "INFO") {
    $line = "{0} [{1}] {2}" -f (Get-Date -Format s), $Level, $Message
    Add-Content -Path $LogPath -Value $line
    $colour = @{ INFO = 'Gray'; OK = 'Green'; WARN = 'Yellow'; ERROR = 'Red' }[$Level]
    Write-Host $line -ForegroundColor $colour
}

function New-TempPassword {
    $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'
    -join (1..14 | ForEach-Object { $chars[(Get-Random -Maximum $chars.Length)] })
}

# Make sure the base OU exists
if (-not (Get-ADOrganizationalUnit -Filter "DistinguishedName -eq '$baseDN'" -ErrorAction SilentlyContinue)) {
    if ($PSCmdlet.ShouldProcess($baseDN, "Create base OU")) {
        New-ADOrganizationalUnit -Name $BaseOU -Path $domainDN
        Write-Log "Created OU $baseDN" OK
    }
}

$handOff = @()
foreach ($row in Import-Csv $CsvPath) {
    $sam   = ("{0}.{1}" -f $row.FirstName, $row.LastName).ToLower() -replace '[^a-z.]', ''
    $ouDN  = "OU=$($row.Department),$baseDN"
    $group = "GG_$($row.Department)"

    if (Get-ADUser -Filter "SamAccountName -eq '$sam'" -ErrorAction SilentlyContinue) {
        Write-Log "$sam already exists, skipping" WARN
        continue
    }

    # Department OU and group
    if (-not (Get-ADOrganizationalUnit -Filter "DistinguishedName -eq '$ouDN'" -ErrorAction SilentlyContinue) -and
        $PSCmdlet.ShouldProcess($ouDN, "Create department OU")) {
        New-ADOrganizationalUnit -Name $row.Department -Path $baseDN
        Write-Log "Created OU $ouDN" OK
    }
    if (-not (Get-ADGroup -Filter "Name -eq '$group'" -ErrorAction SilentlyContinue) -and
        $PSCmdlet.ShouldProcess($group, "Create security group")) {
        New-ADGroup -Name $group -GroupScope Global -GroupCategory Security -Path $ouDN
        Write-Log "Created group $group" OK
    }

    $password = New-TempPassword
    $params = @{
        Name                  = "$($row.FirstName) $($row.LastName)"
        GivenName             = $row.FirstName
        Surname               = $row.LastName
        SamAccountName        = $sam
        UserPrincipalName     = "$sam@$Domain"
        Title                 = $row.Title
        Department            = $row.Department
        Path                  = $ouDN
        AccountPassword       = (ConvertTo-SecureString $password -AsPlainText -Force)
        ChangePasswordAtLogon = $true
        Enabled               = $true
    }

    if ($PSCmdlet.ShouldProcess($sam, "Create user")) {
        try {
            New-ADUser @params
            Add-ADGroupMember -Identity $group -Members $sam
            Write-Log "Created $sam in $($row.Department), added to $group" OK
            $handOff += [pscustomobject]@{ User = $sam; TempPassword = $password }
        } catch {
            Write-Log "Failed to create ${sam}: $($_.Exception.Message)" ERROR
        }
    }
}

if ($handOff) {
    $out = ".\handoff-$(Get-Date -Format yyyyMMdd-HHmm).csv"
    $handOff | Export-Csv $out -NoTypeInformation
    Write-Log "$($handOff.Count) users created. Temporary passwords saved to $out (delete after hand-off)." OK
}
