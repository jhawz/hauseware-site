# Runs the full website check in Docker Desktop on Windows.
# Usage:  powershell -ExecutionPolicy Bypass -File tools\check.ps1 [-Release]
param([switch]$Release)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
New-Item -ItemType Directory -Force -Path reports | Out-Null
docker build -f Dockerfile.check -t hauseware-site-check .
if ($LASTEXITCODE -ne 0) { throw "docker build failed" }
$releaseFlag = if ($Release) { '1' } else { '0' }
docker run --rm --init --ipc=host `
  -e RELEASE=$releaseFlag -e SITE_URL=$env:SITE_URL -e ALLOW_DRAFT_LEGAL=$env:ALLOW_DRAFT_LEGAL -e CHECK_EXTERNAL=$env:CHECK_EXTERNAL `
  -v "${PWD}\reports:/site/reports" `
  hauseware-site-check
if ($LASTEXITCODE -ne 0) { throw "Website check FAILED (see output above)" }
Write-Host "Website check passed. Lighthouse reports: reports\lighthouse\"
