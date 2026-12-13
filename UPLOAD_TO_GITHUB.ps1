param(
  [Parameter(Mandatory=$true)]
  [string]$RepoUrl
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
  git init -b main
  git add -A
  git commit -m "Initial release: Kimya 12 Kurdistan v1.0.0 (iOS/iPadOS, Android, Offline PWA & Desktop)"
}

$existing = git remote
if ($existing -contains "origin") {
  git remote set-url origin $RepoUrl
} else {
  git remote add origin $RepoUrl
}

Write-Host "Pushing main branch to $RepoUrl ..." -ForegroundColor Cyan
git push -u origin main

if ($RepoUrl -match "github\.com[:/]([^/]+)/([^/.]+)") {
  $owner = $Matches[1]
  $repo  = $Matches[2]
  Write-Host ""
  Write-Host "DONE! Your live links:" -ForegroundColor Green
  Write-Host "  GitHub Repo         : https://github.com/$owner/$repo"
  Write-Host "  iOS IPA Actions     : https://github.com/$owner/$repo/actions"
  Write-Host "  Releases (.ipa/.apk): https://github.com/$owner/$repo/releases"
  Write-Host "  iPhone/iPad App     : https://$owner.github.io/$repo/"
}
