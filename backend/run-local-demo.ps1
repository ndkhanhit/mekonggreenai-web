$ErrorActionPreference = "Stop"

$envFilePath = Join-Path $PSScriptRoot ".env.local"
$settings = @{}
if (Test-Path -LiteralPath $envFilePath) {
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
}

$adminUsername = if ($settings.ContainsKey("ADMIN_USERNAME")) { $settings["ADMIN_USERNAME"] } else { $env:ADMIN_USERNAME }
$adminPassword = if ($settings.ContainsKey("ADMIN_PASSWORD")) { $settings["ADMIN_PASSWORD"] } else { $env:ADMIN_PASSWORD }
if ([bool]$adminUsername -ne [bool]$adminPassword) {
    throw "Cần khai báo đồng thời ADMIN_USERNAME và ADMIN_PASSWORD để tạo tài khoản admin đầu tiên."
}

if ($adminUsername -and $adminPassword) {
    $env:ADMIN_USERNAME = $adminUsername
    $env:ADMIN_PASSWORD = $adminPassword
} else {
    Write-Host "Không có thông tin khởi tạo admin; backend sẽ dùng tài khoản đã lưu trong database."
}
$env:SERVER_ADDRESS = if ($settings["SERVER_ADDRESS"]) { $settings["SERVER_ADDRESS"] } elseif ($env:SERVER_ADDRESS) { $env:SERVER_ADDRESS } else { "127.0.0.1" }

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
