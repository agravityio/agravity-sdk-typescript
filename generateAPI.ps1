# Generates the four SDK packages from the locally running backend into .\src.
# Publishing is done by GitHub Actions when a version tag is pushed (see README.md).
#   -NoPrompt: run without waiting for key presses and without asking for the copy to the portal
#   -CopyToPortal: copy the Angular packages to the portal without asking
param ([switch]$NoPrompt, [switch]$CopyToPortal)

function Wait-Key {
    if ($NoPrompt) { return }
    Write-Host "Press any key to continue ..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

function Assert-Generated {
    if ($LASTEXITCODE -eq 0) { return }
    Write-Host "OpenAPI Generator failed (see above). Undo the deleted folder with: git restore src"
    Remove-Item -Path "openapi-private.json", "openapi-public.json" -Force -ErrorAction SilentlyContinue
    Wait-Key
    exit 1
}

# check if $env:OAUTH2_TOKEN is set, if not: exit
if ($null -eq $env:AGRAVITY_OAUTH2_TOKEN) {
    Write-Host "Please set AGRAVITY_OAUTH2_TOKEN environment variable"
    Wait-Key
    exit 1
}

# check if $env:OPENAPI_GENERATOR is set, if not: exit
if ($null -eq $env:OPENAPI_GENERATOR) {
    Write-Host "Please set OPENAPI_GENERATOR path to the openapi-generator-cli.jar"
    Wait-Key
    exit 1
}

# check REST API endpoint /version if backend is running with API key $env:API_KEY as "x-functions-key" header, catch it and if it is not running: exit
$version = (Invoke-RestMethod -Uri http://localhost:7072/api/version -Method Get -ContentType "application/json" -ErrorAction SilentlyContinue).version

if ($null -eq $version) {
    Write-Host "Please start backend before generating API"
    Wait-Key
    exit 1
}

# get portal path from apiPath.txt file (optional)
$apiPath = Get-Content .\apiPath.txt -ErrorAction SilentlyContinue
if ($null -eq $apiPath) {
    $apiPath="..\..\portal_unleashed"
}

#add "\api" to apiPath
$apiPath = $apiPath + "\libs\api"

# echo apiPath
Write-Host "Using apiPath: $apiPath"

# echo apiVersion
Write-Host "Generate API with apiVersion: $version"

Wait-Key

Write-Host "Start generating API ..."

# download both contracts before anything is deleted: an expired token must not leave the repository without src
try {
    Invoke-WebRequest -Uri "http://localhost:7071/api/openapi/v3.json" -Headers @{"Authorization" = "$env:AGRAVITY_OAUTH2_TOKEN"} -OutFile "openapi-private.json" -ErrorAction Stop
    Invoke-WebRequest -Uri "http://localhost:7072/api/openapi/v3.json" -OutFile "openapi-public.json" -ErrorAction Stop
    foreach ($file in "openapi-private.json", "openapi-public.json") {
        if ([string]::IsNullOrWhiteSpace((Get-Content $file -Raw))) { throw "$file is empty" }
    }
} catch {
    Write-Host "Could not download the OpenAPI contracts: $($_.Exception.Message)"
    Write-Host "Check that the backend is running and AGRAVITY_OAUTH2_TOKEN is valid"
    Remove-Item -Path "openapi-private.json", "openapi-public.json" -Force -ErrorAction SilentlyContinue
    Wait-Key
    exit 1
}

Write-Host "Removing old src folder ..."

# delete folder .\src without error output
Remove-Item -Path .\src -Recurse -Force -ErrorAction SilentlyContinue

# generate API

Write-Host "Calling private API"

$angularVersion = "21.0.0"

#$params="apiModulePrefix=Agravity,configurationPrefix=Agravity,modelFileSuffix=.agravity,serviceFileSuffix=.agravity,ngVersion=14.0.0,npmName=agravityAPI-private,npmVersion=$version"
$params = "apiModulePrefix=Agravity,configurationPrefix=Agravity,modelFileSuffix=.agravity,serviceFileSuffix=.agravity,ngVersion=$angularVersion,npmName=@agravity/private,supportsES6=true,npmRepository=https://registry.npmjs.org/,useSingleRequestParameter=true"
#npx @openapitools/openapi-generator-cli generate -i openapi-private.json -g typescript-angular -o src/agravityAPI-private/ --additional-properties=$params
java -jar $env:OPENAPI_GENERATOR generate -i openapi-private.json -g typescript-angular -o src/agravityAPI-private/ --additional-properties=$params
Assert-Generated
# framework independent client (Node 18+, browsers): uses fetch, property names stay as in the API (snake_case)
$fetchParams = "supportsES6=true,npmRepository=https://registry.npmjs.org/,modelPropertyNaming=original"
java -jar $env:OPENAPI_GENERATOR generate -i openapi-private.json -g typescript-fetch -o src/agravityAPI-ts-private/ --global-property "apiDocs=false,modelDocs=false" --additional-properties="$fetchParams,npmName=@agravity/ts-private"
Assert-Generated

# delete openapi-private.json
Remove-Item -Path .\openapi-private.json -Force

Write-Host "Calling public API"
$params = "apiModulePrefix=AgravityPublic,configurationPrefix=AgravityPublic,modelFileSuffix=.pub.agravity,serviceFileSuffix=.pub.agravity,ngVersion=$angularVersion,npmName=@agravity/public,supportsES6=true,npmRepository=https://registry.npmjs.org/,useSingleRequestParameter=true"
#npx @openapitools/openapi-generator-cli generate -i openapi-public.json -g typescript-angular -o src/agravityAPI-public/ --additional-properties=$params
java -jar $env:OPENAPI_GENERATOR generate -i openapi-public.json -g typescript-angular -o src/agravityAPI-public/ --additional-properties=$params
Assert-Generated
java -jar $env:OPENAPI_GENERATOR generate -i openapi-public.json -g typescript-fetch -o src/agravityAPI-ts-public/ --global-property "apiDocs=false,modelDocs=false" --additional-properties="$fetchParams,npmName=@agravity/ts-public"
Assert-Generated

# delete openapi-public.json
Remove-Item -Path .\openapi-public.json -Force

Write-Host "Generate complete"
Write-Host "Start replacements"
function ReplaceStringInFiles {
    [CmdletBinding()]
    param (
        [Parameter(Mandatory = $true, Position = 0)][string]$FolderPath,
        [Parameter(Mandatory = $true, Position = 1)][string]$SearchString,
        [Parameter(Mandatory = $true, Position = 2)][AllowEmptyString()][string]$ReplaceString,
        [switch]$Literal
    )

    Get-ChildItem -Path $FolderPath -Recurse -File | ForEach-Object {
        $content = Get-Content $_.FullName -Raw
        if ($Literal) {
            if ($content.Contains($SearchString)) {
                $content = $content.Replace($SearchString, $ReplaceString)
                Set-Content $_.FullName -Value $content
            }
        } else {
            if ($content -match $SearchString) {
                $content = $content -replace $SearchString, $ReplaceString
                Set-Content $_.FullName -Value $content
            }
        }
    }
}

function ConvertTo-JsonWithoutHtmlEscaping {
    [CmdletBinding()]
    param (
        [Parameter(Mandatory = $true, ValueFromPipeline = $true)]$InputObject,
        [int]$Depth = 100
    )

    process {
        $json = $InputObject | ConvertTo-Json -Depth $Depth
        $json = $json.Replace('\u003c', '<')
        $json = $json.Replace('\u003e', '>')
        $json = $json.Replace('\u0026', '&')
        return $json
    }
}

function GetChangelogEntriesSinceLastTag {
    [CmdletBinding()]
    param ()

    $recordSeparator = [char]0x1e
    $fieldSeparator = [char]0x1f
    $semverPattern = '^\d+\.\d+\.\d+$'

    $lastTag = git tag --merged HEAD 2>$null |
        Where-Object { $_ -match $semverPattern } |
        Sort-Object { [version]$_ } -Descending |
        Select-Object -First 1

    if (-not [string]::IsNullOrWhiteSpace($lastTag)) {
        $gitRange = "$lastTag..HEAD"
    } else {
        $gitRange = "HEAD"
    }

    # PowerShell returns the output line by line: join it, otherwise multi-line bodies fall apart
    $rawLog = (git log $gitRange --no-merges --format="%s%x1f%b%x1e" 2>$null) -join "`n"
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($rawLog)) {
        return @()
    }

    $entries = @()
    $records = $rawLog -split [regex]::Escape([string]$recordSeparator)
    foreach ($record in $records) {
        if ([string]::IsNullOrWhiteSpace($record)) {
            continue
        }

        $parts = $record -split [regex]::Escape([string]$fieldSeparator), 2
        $subject = $parts[0].Trim()
        if ([string]::IsNullOrWhiteSpace($subject)) {
            continue
        }

        $body = if ($parts.Count -gt 1) { $parts[1].Trim() } else { "" }
        if ([string]::IsNullOrWhiteSpace($body)) {
            $entries += "- $subject"
            continue
        }

        # one sub-item per "- " item or paragraph of the body; lines wrapped in the commit message are joined
        $items = @()
        $current = $null
        foreach ($line in ($body -split "`r?`n")) {
            $text = $line.Trim()
            if ($text -match '^(Co-Authored-By|Signed-off-by):') {
                continue
            }
            if ($text -eq "") {
                if ($null -ne $current) { $items += $current; $current = $null }
            } elseif ($text -match '^[-*]\s+(.*)$') {
                if ($null -ne $current) { $items += $current }
                $current = $Matches[1]
            } elseif ($null -ne $current) {
                $current += " $text"
            } else {
                $current = $text
            }
        }
        if ($null -ne $current) { $items += $current }
        $entries += (@("- $subject") + ($items | ForEach-Object { "  - $_" })) -join "`n"
    }

    return $entries
}

function AddPublishedVersionToChangelog {
    [CmdletBinding()]
    param (
        [Parameter(Mandatory = $true)][string]$ChangelogPath,
        [Parameter(Mandatory = $true)][string]$Version
    )

    $changelogContent = Get-Content -Path $ChangelogPath -Raw
    $versionHeader = "## AgravityAPI <a name=`"$Version`"/> [$Version](https://www.npmjs.com/package/@agravity/private/v/$Version) ($(Get-Date -Format 'yyyy-MM-dd'))"

    # compare without the date: the same version can be generated on several days
    if ($changelogContent.Contains("<a name=`"$Version`"/>")) {
        Write-Host "Changelog already contains version $Version"
        return
    }

    $marker = "It will be upgraded when the Agravity Backend is upgraded and will have the same version."
    if (-not $changelogContent.Contains($marker)) {
        throw "Could not find changelog insertion marker"
    }

    $commitEntries = GetChangelogEntriesSinceLastTag
    $entryText = if ($commitEntries.Count -gt 0) {
        $commitEntries -join "`n"
    } else {
        "- Just version upgrade to match backend"
    }

    $newEntry = "$versionHeader`n`n$entryText"
    $updatedContent = $changelogContent.Replace($marker, "$marker`n`n$newEntry")
    Set-Content -Path $ChangelogPath -Value $updatedContent -NoNewline

    Write-Host "Added changelog entry for published version $Version"
}


ReplaceStringInFiles -FolderPath "src" -SearchString "custom\?: \{ \[key: string\]: object; \} \| null;" -ReplaceString "custom?: any | null;"
Write-Host "Replace custom complete"
ReplaceStringInFiles -FolderPath "src" `
  -SearchString "\[key:\s*string\]\s*:\s*object\b" `
  -ReplaceString "[key: string]: any"
Write-Host "Replace all key-object complete"
ReplaceStringInFiles -FolderPath "src" -SearchString "default_value\?: object \| null;" -ReplaceString "default_value?: any | null;"
Write-Host "Replace default_value complete"
ReplaceStringInFiles -FolderPath "src" -SearchString "ai\?: object \| null;" -ReplaceString "ai?: any | null;"
Write-Host "Replace ai complete"
# The generators write the API version into the header of every file and have no option to leave it out.
# Without it, a version bump only changes package.json and README.md instead of every file.
ReplaceStringInFiles -FolderPath "src" -SearchString "(?m)^ \* The version of the OpenAPI document: .*\r?\n" -ReplaceString ""
Write-Host "Remove version from file headers complete"

# add line in file src\agravityAPI-private\api\assetManagement.agravity.ts after line 482
#$fileContent = Get-Content "src\agravityAPI-private\api\assetManagement.agravity.ts"
#$fileContent[348] = $fileContent[348] + ",`n" + "                body: assetBulkUpdate"
# write file
#$fileContent | Set-Content "src\agravityAPI-private\api\assetManagement.agravity.ts"

#Write-Host "Add line in file src\agravityAPI-private\api\assetManagement.agravity.ts after line 482 complete"

# pretty print whole project using prettier
#npx prettier --write src/**

# $fileContent = Get-Content "src\agravityAPI-private\api\assetVersioning.agravity.ts"
# $fileContent[247] = "            // localVarHeaders = localVarHeaders.set('Content-Type', httpContentTypeSelected);"
    
# # write file
# $fileContent | Set-Content "src\agravityAPI-private\api\assetVersioning.agravity.ts"

# Write-Host "Remove line in file src\agravityAPI-private\api\assetVersioning.agravity.ts after line 150 complete"


# $fileContent = Get-Content "src\agravityAPI-public\api\publicCollectionSecureUpload.pub.agravity.ts"
# $fileContent[287] = "            // localVarHeaders = localVarHeaders.set('Content-Type', httpContentTypeSelected);"
# # write file
# $fileContent | Set-Content "src\agravityAPI-public\api\publicCollectionSecureUpload.pub.agravity.ts"

# Write-Host "Remove line in file src\agravityAPI-public\api\publicCollectionSecureUpload.pub.agravity.ts after line 150 complete"

# add line "export * from './encoder';" at the end of index.ts in src\agravityAPI-private
$fileContent = Get-Content "src\agravityAPI-private\index.ts"
$fileContent += "export * from './encoder';"
# write file
$fileContent | Set-Content "src\agravityAPI-private\index.ts"

# add line "export * from './encoder';" at the end of index.ts in src\agravityAPI-public
$fileContent = Get-Content "src\agravityAPI-public\index.ts"
$fileContent += "export * from './encoder';"
# write file
$fileContent | Set-Content "src\agravityAPI-public\index.ts"

ReplaceStringInFiles -FolderPath "src" -SearchString "`r`n" -ReplaceString "`n"

# Get-ChildItem -Path "src" -Recurse -File | ForEach-Object {(Get-Content $_.FullName -Raw) -replace ,  | Set-Content $_.FullName -NoNewline }

# set the package.json fields that the generator does not take as parameters
$author = (git config user.name)
$keywords = @("agravity", "dam", "globaldam", "apifirst", "api", "sdk", "typescript")
$descriptions = @{
    "private" = "The Agravity GlobalDAM API which allows authenticated users to access the Agravity GlobalDAM Backend"
    "public"  = "The Agravity GlobalDAM API which allows API key authenticated access to the Agravity GlobalDAM Backend"
}
foreach ($folder in "agravityAPI-private", "agravityAPI-public", "agravityAPI-ts-private", "agravityAPI-ts-public") {
    $kind = if ($folder.EndsWith("private")) { "private" } else { "public" }
    $isAngular = Test-Path "src/$folder/ng-package.json"
    $path = "src/$folder/package.json"
    $json = Get-Content -Path $path -Raw | ConvertFrom-Json

    # Add-Member -Force also adds fields the generator leaves out (typescript-fetch has no license and keywords)
    $json | Add-Member -Force -NotePropertyMembers ([ordered]@{
        description = "$($descriptions[$kind]) ($(if ($isAngular) { "Angular" } else { "framework independent, Node 18+ and browsers" }))"
        author      = $author
        keywords    = $keywords + $kind + $(if ($isAngular) { @("angular") } else { @("node", "fetch") })
        # must be a valid SPDX identifier, otherwise npm shows the license as invalid
        license     = "MIT"
    })
    $json.repository.url = "git+https://github.com/agravityio/agravity-sdk-typescript.git"
    $json.publishConfig | Add-Member -NotePropertyName access -NotePropertyValue "public" -Force
    if ($isAngular) {
        # the generated services import @angular/common/http
        $json.peerDependencies | Add-Member -NotePropertyName "@angular/common" -NotePropertyValue "^$angularVersion" -Force
        $json | Add-Member -NotePropertyName overrides -NotePropertyValue @{ 'magic-string' = '0.30.17' } -Force
        # lets the portal build tree-shake the API; only the typescript-fetch generator sets it itself
        $json | Add-Member -NotePropertyName sideEffects -NotePropertyValue $false -Force
    } else {
        # publish only the build output: without "files" npm falls back to .gitignore, which excludes dist
        $json | Add-Member -NotePropertyName files -NotePropertyValue @("dist") -Force
        # fetch is global from Node 18 on
        $json | Add-Member -NotePropertyName engines -NotePropertyValue @{ node = ">=18" } -Force
    }

    $json | ConvertTo-JsonWithoutHtmlEscaping -Depth 100 | Set-Content -Path $path
}

# pretty print whole project using prettier
npx prettier --write src/**

######################### ASK FOR COPY SRC FILES TO AGRVITY-ANGULAR-APP #########################

# ask for copy src files to agrvity-angular-app
$answer = if ($CopyToPortal) { "y" } else { "n" }
if (-not $NoPrompt -and -not $CopyToPortal) {
    Write-Host "Do you want to copy src files to unleashed portal ($apiPath)? (y/n)"
    $answer = Read-Host
}
if ($answer -eq "y") {
    # copy src files to agrvity-angular-app
    $privateSrc = $apiPath+"\private\src"
    Remove-Item -Path $privateSrc -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path .\src\agravityAPI-private -Destination $privateSrc -Recurse -Force

    $publicSrc = $apiPath+"\public\src"
    Remove-Item -Path $publicSrc -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path .\src\agravityAPI-public -Destination $publicSrc -Recurse -Force

    Write-Host "Copy complete"
}

AddPublishedVersionToChangelog -ChangelogPath ".\changelog.md" -Version $version

Write-Host ""
Write-Host "Generated $version. To publish it (see README.md):"
Write-Host "  1. Review src and changelog.md, commit and merge to main"
Write-Host "  2. git tag $version; git push origin $version"
Write-Host "GitHub Actions then builds, checks and publishes all four packages."
if (-not $NoPrompt) { code.cmd .\changelog.md }
