# Master SEO installer for Windows (PowerShell 5.1 or later).
# Copies the skills to ~\.claude\skills (Claude Code) and ~\.agents\skills (Codex, ChatGPT desktop, Cursor,
# Gemini CLI, GitHub Copilot and other Agent Skills tools), and the agents to ~\.claude\agents.
# Older copies of these skills are replaced; nothing else is touched.
$ErrorActionPreference = 'Stop'
$repo = 'subhanrentalservices/master-seo'
$ref = if ($env:MASTER_SEO_REF) { $env:MASTER_SEO_REF } else { 'main' }
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('master-seo-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  Write-Host "Downloading Master SEO ($ref)..."
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $zip = Join-Path $tmp 'repo.zip'
  Invoke-WebRequest -UseBasicParsing -Uri "https://codeload.github.com/$repo/zip/refs/heads/$ref" -OutFile $zip
  Expand-Archive -Path $zip -DestinationPath $tmp
  $src = Get-ChildItem -Path $tmp -Directory | Select-Object -First 1

  foreach ($target in @((Join-Path $HOME '.claude\skills'), (Join-Path $HOME '.agents\skills'))) {
    New-Item -ItemType Directory -Force -Path $target | Out-Null
    foreach ($dir in Get-ChildItem -Path (Join-Path $src.FullName 'skills') -Directory) {
      $dest = Join-Path $target $dir.Name
      if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
      Copy-Item -Recurse -Path $dir.FullName -Destination $dest
    }
    Write-Host "  15 skills  -> $target"
  }

  $agents = Join-Path $HOME '.claude\agents'
  New-Item -ItemType Directory -Force -Path $agents | Out-Null
  Copy-Item -Path (Join-Path $src.FullName 'agents\*.md') -Destination $agents -Force
  Write-Host "  7 agents   -> $agents"
  Write-Host 'Done. Restart your AI tool, then ask: "Run an SEO audit of https://example.com"'
}
finally { Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue }
