$ErrorActionPreference = 'Stop'

$ProjectRoot  = Split-Path -Parent $MyInvocation.MyCommand.Path
$ElectronDist = Join-Path $ProjectRoot 'node_modules\electron\dist'
$WebDist      = Join-Path $ProjectRoot 'dist'
$ElectronSrc  = Join-Path $ProjectRoot 'electron'
$OutDir       = Join-Path $ProjectRoot 'release\Kimya12Kurdistan-win32-x64'
$AppDir       = Join-Path $OutDir 'resources\app'

if (-not (Test-Path (Join-Path $ElectronDist 'electron.exe'))) {
    throw "Electron binary not found at $ElectronDist"
}
if (-not (Test-Path (Join-Path $WebDist 'index.html'))) {
    throw "Built web app not found at $WebDist. Run 'npm.cmd run build' first."
}

Write-Host '[1/4] Preparing Kimya12Kurdistan-win32-x64 directory ...'
if (Test-Path $OutDir) { Remove-Item -Recurse -Force $OutDir }
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

Write-Host '[2/4] Copying Electron v35 runtime ...'
Copy-Item -Recurse -Force (Join-Path $ElectronDist '*') $OutDir
Rename-Item -Path (Join-Path $OutDir 'electron.exe') -NewName 'Kimya12Kurdistan.exe'
$DefaultAsar = Join-Path $OutDir 'resources\default_app.asar'
if (Test-Path $DefaultAsar) { Remove-Item -Force $DefaultAsar }

Write-Host '[3/4] Bundling offline Kimya12 app into resources/app ...'
New-Item -ItemType Directory -Force -Path $AppDir | Out-Null
Copy-Item -Recurse -Force $WebDist (Join-Path $AppDir 'dist')
Copy-Item -Recurse -Force $ElectronSrc (Join-Path $AppDir 'electron')

$MinPkg = @"
{
  "name": "kimya12-kurdistan-offline",
  "version": "1.0.0",
  "main": "electron/main.cjs"
}
"@
[System.IO.File]::WriteAllText((Join-Path $AppDir 'package.json'), $MinPkg, (New-Object System.Text.UTF8Encoding($false)))

Write-Host '[4/4] Verifying Windows Desktop executable ...'
$ExePath = Join-Path $OutDir 'Kimya12Kurdistan.exe'
$ExeMB = [Math]::Round((Get-Item $ExePath).Length / 1MB, 2)
Write-Host "SUCCESS! Offline Windows Desktop app packaged:"
Write-Host "  $ExePath ($ExeMB MB)"
