$ErrorActionPreference = "Stop"

$path = "src\i18n\index.ts"
$backup = "src\i18n\index.ts.backup-before-ai-studio-fix"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " DREVAIA - AI STUDIO I18N REPAIR" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path $path)) {
    throw "No existe el archivo: $path"
}

Copy-Item $path $backup -Force
Write-Host "[1/5] Backup creado:" -ForegroundColor Green
Write-Host "      $backup"

$content = Get-Content $path -Raw -Encoding UTF8

function Find-MatchingBrace {
    param(
        [string]$Text,
        [int]$OpenIndex
    )

    $depth = 0
    $inString = $false
    $quote = ''
    $escaped = $false

    for ($i = $OpenIndex; $i -lt $Text.Length; $i++) {
        $char = $Text[$i]

        if ($inString) {
            if ($escaped) {
                $escaped = $false
                continue
            }

            if ($char -eq '\') {
                $escaped = $true
                continue
            }

            if ($char -eq $quote) {
                $inString = $false
            }

            continue
        }

        if ($char -eq '"' -or $char -eq "'") {
            $inString = $true
            $quote = $char
            continue
        }

        if ($char -eq '{') {
            $depth++
        }
        elseif ($char -eq '}') {
            $depth--

            if ($depth -eq 0) {
                return $i
            }
        }
    }

    throw "No se encontró la llave de cierre correspondiente."
}

function Extract-AiStudioBlocks {
    param(
        [string]$Text
    )

    $blocks = @()
    $positions = @()
    $searchIndex = 0

    while ($true) {
        $match = [regex]::Match(
            $Text.Substring($searchIndex),
            '(?m)^\s*aiStudio\s*:\s*\{'
        )

        if (-not $match.Success) {
            break
        }

        $start = $searchIndex + $match.Index
        $openBrace = $searchIndex + $match.Index + $match.Value.LastIndexOf('{')
        $closeBrace = Find-MatchingBrace -Text $Text -OpenIndex $openBrace

        $blockEnd = $closeBrace + 1

        if ($blockEnd -lt $Text.Length -and $Text[$blockEnd] -eq ',') {
            $blockEnd++
        }

        $blocks += $Text.Substring($start, $blockEnd - $start)
        $positions += @{
            Start = $start
            End   = $blockEnd
        }

        $searchIndex = $blockEnd
    }

    return @{
        Blocks    = $blocks
        Positions = $positions
    }
}

Write-Host "[2/5] Buscando bloques aiStudio..." -ForegroundColor Yellow

$result = Extract-AiStudioBlocks -Text $content
$blocks = @($result.Blocks)
$positions = @($result.Positions)

Write-Host "      Bloques encontrados: $($blocks.Count)"

if ($blocks.Count -ne 4) {
    throw "Se esperaban exactamente 4 bloques aiStudio y se encontraron $($blocks.Count). No se modificará el archivo."
}

Write-Host "[3/5] Eliminando bloques aiStudio de sus posiciones incorrectas..." -ForegroundColor Yellow

for ($i = $positions.Count - 1; $i -ge 0; $i--) {
    $start = $positions[$i].Start
    $length = $positions[$i].End - $positions[$i].Start

    $content = $content.Remove($start, $length)
}

Write-Host "      Bloques eliminados correctamente."

Write-Host "[4/5] Insertando aiStudio en el nivel raíz de cada idioma..." -ForegroundColor Yellow

$languageOrder = @("es", "pt", "fr", "en")

for ($i = $languageOrder.Count - 1; $i -ge 0; $i--) {

    $language = $languageOrder[$i]
    $block = $blocks[$i]

    $pattern = "(?m)^  " + [regex]::Escape($language) + "\s*:\s*\{"

    $match = [regex]::Match($content, $pattern)

    if (-not $match.Success) {
        throw "No se encontró el bloque raíz del idioma: $language"
    }

    $openBrace = $content.IndexOf('{', $match.Index)

    if ($openBrace -lt 0) {
        throw "No se encontró la llave de apertura del idioma: $language"
    }

    $insert = "`r`n    " + $block.Trim() + "`r`n"

    $content = $content.Insert($openBrace + 1, $insert)

    Write-Host "      $language -> aiStudio insertado."
}

Write-Host "[5/5] Guardando archivo reparado..." -ForegroundColor Yellow

Set-Content -Path $path -Value $content -Encoding UTF8

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host " REPARACION COMPLETADA" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Archivo:"
Write-Host "  $path"
Write-Host ""
Write-Host "Backup:"
Write-Host "  $backup"
Write-Host ""