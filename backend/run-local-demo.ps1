$ErrorActionPreference = "Stop"

$envFilePath = Join-Path $PSScriptRoot ".env.local"
if (-not (Test-Path -LiteralPath $envFilePath)) {
    throw "Không tìm thấy backend/.env.local để đọc tài khoản demo."
}

$settings = @{}
foreach ($line in Get-Content -LiteralPath $envFilePath) {
    $trimmedLine = $line.Trim()
    if (-not $trimmedLine -or $trimmedLine.StartsWith("#")) {
        continue
    }

    $separatorIndex = $trimmedLine.IndexOf("=")
    if ($separatorIndex -le 0) {
        throw "Dòng cấu hình không đúng định dạng trong backend/.env.local."
    }

    $key = $trimmedLine.Substring(0, $separatorIndex).Trim()
    $value = $trimmedLine.Substring($separatorIndex + 1).Trim()
    $settings[$key] = $value
}

if (-not $settings["ADMIN_USERNAME"] -or -not $settings["ADMIN_PASSWORD"]) {
    throw "backend/.env.local cần có ADMIN_USERNAME và ADMIN_PASSWORD."
}

$env:ADMIN_USERNAME = $settings["ADMIN_USERNAME"]
$env:ADMIN_PASSWORD = $settings["ADMIN_PASSWORD"]
$env:SERVER_ADDRESS = if ($settings["SERVER_ADDRESS"]) { $settings["SERVER_ADDRESS"] } else { "127.0.0.1" }

$repoRootPath = Split-Path -Parent $PSScriptRoot
$composeFilePath = Join-Path $repoRootPath "docker-compose.yml"
& docker compose -f $composeFilePath up -d postgres redis
if ($LASTEXITCODE -ne 0) {
    throw "Không thể khởi động PostgreSQL và Redis bằng Docker Compose."
}

$mavenExitCode = 0
Push-Location $PSScriptRoot
try {
    & mvn spring-boot:run
    $mavenExitCode = $LASTEXITCODE
}
finally {
    Pop-Location
}

if ($mavenExitCode -ne 0) {
    throw "Backend kết thúc với mã lỗi $mavenExitCode."
}
