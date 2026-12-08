$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

# Auto-detect JAVA_HOME if unset
if (-not $env:JAVA_HOME) {
    $javaOut = cmd /c "java -XshowSettings:properties -version 2>&1"
    $javaHomeLine = $javaOut | Select-String "java.home"
    if ($javaHomeLine) {
        $env:JAVA_HOME = ($javaHomeLine.ToString().Split("=")[1]).Trim()
    }
}

# Auto-detect ANDROID_HOME / ANDROID_SDK_ROOT
$defaultSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
if (-not $env:ANDROID_HOME -and (Test-Path $defaultSdk)) {
    $env:ANDROID_HOME = $defaultSdk
}
if (-not $env:ANDROID_SDK_ROOT -and $env:ANDROID_HOME) {
    $env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
}

if (-not $env:ANDROID_HOME -or -not (Test-Path $env:ANDROID_HOME)) {
    throw "Khong tim thay Android SDK tai $defaultSdk. Vui long kiem tra ANDROID_HOME."
}

# Ensure android/local.properties points to SDK
$escapedSdk = $env:ANDROID_HOME.Replace("\", "\\").Replace(":", "\:")
Set-Content -Path (Join-Path $projectRoot "android\local.properties") -Value "sdk.dir=$escapedSdk" -Encoding ASCII

Write-Host "==> [1/3] Build Web Bundle & Sync sang Android..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx cap sync android
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "==> [2/3] Bien dich Android APK bang Gradle..." -ForegroundColor Cyan
Set-Location (Join-Path $projectRoot "android")
& .\gradlew.bat assembleDebug --no-daemon
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Set-Location $projectRoot
$srcApk = Join-Path $projectRoot "android\app\build\outputs\apk\debug\app-debug.apk"
$releaseDir = Join-Path $projectRoot "releases"
New-Item -ItemType Directory -Force -Path $releaseDir | Out-Null
$destApk = Join-Path $releaseDir "HanNguThuPhong-HSKLearn-v1.0.apk"
Copy-Item -Path $srcApk -Destination $destApk -Force

$sizeMB = [math]::Round((Get-Item $destApk).Length / 1MB, 2)
Write-Host ""
Write-Host "==> [3/3] HOAN TAT XUAT FILE APK ($sizeMB MB)!" -ForegroundColor Green
Write-Host "Duong dan file APK: $destApk" -ForegroundColor Yellow
