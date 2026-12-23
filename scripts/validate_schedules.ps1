# PendolApp — Validatore deterministico degli orari e dei nodi (Windows PowerShell, 0 token LLM)
# Uso: powershell -ExecutionPolicy Bypass -File scripts/validate_schedules.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$opDir = Join-Path $root 'data\operators'
$nodesFile = Join-Path $root 'data\nodes.js'

$errors = New-Object System.Collections.Generic.List[string]
$warnings = New-Object System.Collections.Generic.List[string]

function To-Mins([string]$t) {
  if ($t -notmatch '^(\d{2}):(\d{2})$') { return $null }
  $h = [int]$Matches[1]; $m = [int]$Matches[2]
  if ($h -gt 23 -or $m -gt 59) { return $null }
  return $h * 60 + $m
}

if (-not (Test-Path $nodesFile)) {
  $errors.Add("File mancante: data/nodes.js")
}

$validCodes = @('FE6', 'A6', 'SA', 'Sc', 'NS', 'L', 'FES')
$totalOps = 0
$totalLines = 0
$totalDeps = 0
$seenLineNames = @{}

Get-ChildItem -Path $opDir -Filter '*.js' | Sort-Object Name | ForEach-Object {
  $file = $_.Name
  $content = Get-Content -Raw -Encoding UTF8 $_.FullName
  $totalOps++

  # Controlla nomi linea duplicati
  $lineMatches = [regex]::Matches($content, "name:\s*'((?:\\'|[^'])+)'")
  # Primo match di solito è il nome operatore, saltiamo quelli fuori da lines[] verificando se contengono '·' o '→'
  foreach ($m in $lineMatches) {
    $lname = $m.Groups[1].Value -replace "\\'", "'"
    if ($lname -match '·|→|↔') {
      $totalLines++
      if ($seenLineNames.ContainsKey($lname)) {
        $errors.Add("[$file] Nome linea duplicato: '$lname' (già in $($seenLineNames[$lname]))")
      } else {
        $seenLineNames[$lname] = $file
      }
      if ($lname -match '↔') {
        $warnings.Add("[$file] Linea potenzialmente bidirezionale (separare A/R): '$lname'")
      }
    }
  }

  # Controlla ogni dep { t: 'HH:MM', ..., times: { ... } }
  $depMatches = [regex]::Matches($content, "\{\s*t:\s*'([^']+)'([^}]*(?:\{[^}]*\}[^}]*)?)\}")
  foreach ($dm in $depMatches) {
    $totalDeps++
    $tVal = $dm.Groups[1].Value
    $body = $dm.Groups[2].Value
    if ($null -eq (To-Mins $tVal)) {
      $errors.Add("[$file] Orario partenza non valido: '$tVal'")
    }
    if ($body -match "validity:\s*'([^']+)'") {
      $vc = $Matches[1]
      if ($validCodes -notcontains $vc) {
        $errors.Add("[$file] Codice validity sconosciuto '$vc' nella corsa $tVal")
      }
    }
    if ($body -match "times:\s*\{([^}]+)\}") {
      $timesBody = $Matches[1]
      $pairs = [regex]::Matches($timesBody, "'((?:\\'|[^'])+)'\s*:\s*'([^']+)'")
      $prevMins = -1
      $prevStop = ''
      $seenStops = @{}
      foreach ($p in $pairs) {
        $stop = $p.Groups[1].Value -replace "\\'", "'"
        $tm = $p.Groups[2].Value
        $mins = To-Mins $tm
        if ($null -eq $mins) {
          $errors.Add("[$file] Corsa ${tVal}: orario non valido '$tm' per '$stop'")
          continue
        }
        if ($seenStops.ContainsKey($stop)) {
          $errors.Add("[$file] Corsa ${tVal}: fermata duplicata '$stop' in times")
        }
        $seenStops[$stop] = $true
        if ($prevMins -ge 0 -and $mins -le $prevMins) {
          $errors.Add("[$file] Corsa ${tVal}: orario non crescente '$prevStop' ($prevMins) -> '$stop' ($tm)")
        }
        $prevMins = $mins
        $prevStop = $stop
      }
    }
  }
}

Write-Host "=== PendolApp Schedule Validator ==="
Write-Host "Operatori: $totalOps | Linee: $totalLines | Corse: $totalDeps"
Write-Host "Errori: $($errors.Count) | Avvisi: $($warnings.Count)"

if ($warnings.Count -gt 0) {
  Write-Host "`nAVVISI:"
  $warnings | ForEach-Object { Write-Host "  [WARN] $_" }
}
if ($errors.Count -gt 0) {
  Write-Host "`nERRORI:"
  $errors | ForEach-Object { Write-Host "  [ERR]  $_" }
  exit 1
}

Write-Host "`nOK: tutti i file orari sono validi."
exit 0
