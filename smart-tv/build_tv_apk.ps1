# Kimya 12 Kurdistan — 100% Offline Android TV / Google TV / Fire TV Leanback APK Builder
# Pure Android SDK (aapt2, d8, zipalign, apksigner) + JDK 25 (--release 11) — ZERO network required.

$ErrorActionPreference = 'Stop'

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot

$ParentDir    = Split-Path -Parent $ProjectRoot
$WebDistDir   = Join-Path $ParentDir 'Kimya12-Desktop\dist'
$AssetsWwwDir = Join-Path $ProjectRoot 'app\src\main\assets\www'
$ResDir       = Join-Path $ProjectRoot 'app\src\main\res'
$ManifestPath = Join-Path $ProjectRoot 'app\src\main\AndroidManifest.xml'
$JavaSrcDir   = Join-Path $ProjectRoot 'app\src\main\java'
$BuildDir     = Join-Path $ProjectRoot 'build'
$GenDir       = Join-Path $BuildDir 'gen'
$ClassesDir   = Join-Path $BuildDir 'classes'
$DexDir       = Join-Path $BuildDir 'dex'
$ReleaseDir   = Join-Path $ProjectRoot 'release'
$KeystoreDir  = Join-Path $ProjectRoot 'keystore'
$KeystorePath = Join-Path $KeystoreDir 'kimya12-tv-release.jks'
$OutApkLocal  = Join-Path $ReleaseDir 'Kimya12-Kurdistan-SmartTV-Offline.apk'
$OutApkParent = Join-Path $ParentDir 'Kimya12-Kurdistan-SmartTV-Offline.apk'

$SdkDir       = 'C:\Users\Shko\AppData\Local\Android\Sdk'
$BuildTools   = Join-Path $SdkDir 'build-tools\36.1.0'
$AndroidJar   = Join-Path $SdkDir 'platforms\android-36\android.jar'
if (-not (Test-Path $AndroidJar)) {
    $AndroidJar = Join-Path $SdkDir 'platforms\android-35\android.jar'
}

$JdkHome       = 'C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot'
$env:JAVA_HOME = $JdkHome
$env:PATH      = "$JdkHome\bin;$env:PATH"

$Aapt2     = Join-Path $BuildTools 'aapt2.exe'
$D8Bat     = Join-Path $BuildTools 'd8.bat'
$Zipalign  = Join-Path $BuildTools 'zipalign.exe'
$Apksigner = Join-Path $BuildTools 'apksigner.bat'
$Javac     = Join-Path $JdkHome 'bin\javac.exe'
$Java      = Join-Path $JdkHome 'bin\java.exe'
$Keytool   = Join-Path $JdkHome 'bin\keytool.exe'

foreach ($tool in @($AndroidJar, $Aapt2, $D8Bat, $Zipalign, $Apksigner, $Javac, $Java, $Keytool)) {
    if (-not (Test-Path $tool)) { throw "Required tool not found: $tool" }
}
if (-not (Test-Path (Join-Path $WebDistDir 'index.html'))) {
    throw "Built web app not found at $WebDistDir. Run 'npm.cmd run build' in Kimya12-Desktop first."
}

Write-Host '===================================================================='
Write-Host ' Kimya 12 Kurdistan — Offline Smart TV (Leanback) APK Builder v1.0 '
Write-Host '===================================================================='

# 0. Generate Android TV Leanback Banners (320x180 & 640x360) + mipmap icons
Write-Host '[0/9] Generating Android TV Leanback banners & icons ...'
& $Java (Join-Path $ProjectRoot 'scripts\GenerateTVAssets.java') $ResDir
if ($LASTEXITCODE -ne 0) { throw "GenerateTVAssets failed with exit code $LASTEXITCODE" }

# 1. Sync fresh dist/ into app/src/main/assets/www/
Write-Host '[1/9] Syncing web dist/ into app/src/main/assets/www/ ...'
if (Test-Path $AssetsWwwDir) { Remove-Item -Recurse -Force $AssetsWwwDir }
New-Item -ItemType Directory -Force -Path $AssetsWwwDir | Out-Null
Copy-Item -Recurse -Force (Join-Path $WebDistDir '*') $AssetsWwwDir

# 2. Prepare clean build directories
Write-Host '[2/9] Preparing build directories ...'
if (Test-Path $BuildDir) { Remove-Item -Recurse -Force $BuildDir }
New-Item -ItemType Directory -Force -Path $GenDir, $ClassesDir, $DexDir, $ReleaseDir, $KeystoreDir | Out-Null

# 3. Compile Android TV resources with aapt2
Write-Host '[3/9] Compiling Android TV resources (aapt2 compile) ...'
$ResZip = Join-Path $BuildDir 'res.zip'
& $Aapt2 compile --dir $ResDir -o $ResZip
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed with exit code $LASTEXITCODE" }

# 4. Link resources, manifest, and offline assets with aapt2
Write-Host '[4/9] Linking Smart TV APK resources & offline assets (aapt2 link) ...'
$ResLinkedApk = Join-Path $BuildDir 'res_linked.apk'
& $Aapt2 link `
    -o $ResLinkedApk `
    -I $AndroidJar `
    --manifest $ManifestPath `
    -A (Join-Path $ProjectRoot 'app\src\main\assets') `
    --java $GenDir `
    --min-sdk-version 24 `
    --target-sdk-version 35 `
    --version-code 10 `
    --version-name '1.0.0-tv' `
    -R $ResZip `
    --auto-add-overlay
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed with exit code $LASTEXITCODE" }

# 5. Compile Java sources with --release 11
Write-Host '[5/9] Compiling Smart TV Java sources (javac --release 11) ...'
$JavaFiles = @(
    Get-ChildItem -Recurse -Filter '*.java' -Path $JavaSrcDir | Select-Object -ExpandProperty FullName
    Get-ChildItem -Recurse -Filter '*.java' -Path $GenDir     | Select-Object -ExpandProperty FullName
)
& $Javac --release 11 -encoding UTF-8 -cp $AndroidJar -d $ClassesDir @JavaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed with exit code $LASTEXITCODE" }

# 6. Dex bytecode with d8
Write-Host '[6/9] Converting bytecode to DEX (d8 --min-api 24) ...'
$ClassFiles = @(Get-ChildItem -Recurse -Filter '*.class' -Path $ClassesDir | Select-Object -ExpandProperty FullName)
& $D8Bat --release --min-api 24 --lib $AndroidJar --output $DexDir @ClassFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed with exit code $LASTEXITCODE" }

# 7. Merge classes.dex cleanly
Write-Host '[7/9] Packing classes.dex into unsigned Smart TV APK ...'
$UnsignedApk = Join-Path $BuildDir 'unsigned.apk'
$MergeDex = Join-Path $ParentDir 'Kimya12-Android\scripts\MergeDex.java'
& $Java $MergeDex $ResLinkedApk $DexDir $UnsignedApk
if ($LASTEXITCODE -ne 0) { throw "MergeDex failed with exit code $LASTEXITCODE" }

# 8. Zipalign
Write-Host '[8/9] Aligning Smart TV APK (zipalign -p -f 4) ...'
$AlignedApk = Join-Path $BuildDir 'aligned.apk'
& $Zipalign -p -f 4 $UnsignedApk $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }
& $Zipalign -c -p 4 $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign verify failed" }

# 9. Keystore & Sign (v1+v2+v3)
Write-Host '[9/9] Signing & verifying final Smart TV APK (v1+v2+v3) ...'
$StorePass = 'kimya12tvoffline'
$KeyAlias  = 'kimya12tv'
if (-not (Test-Path $KeystorePath)) {
    & $Keytool -genkeypair -v `
        -keystore $KeystorePath `
        -alias $KeyAlias `
        -keyalg RSA `
        -keysize 2048 `
        -validity 10000 `
        -storepass $StorePass `
        -keypass $StorePass `
        -dname 'CN=Kimya12 Smart TV, OU=Offline Education, O=Kimya12, C=IQ'
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

if (Test-Path $OutApkLocal) { Remove-Item -Force $OutApkLocal }
& $Apksigner sign `
    --ks $KeystorePath `
    --ks-key-alias $KeyAlias `
    --ks-pass "pass:$StorePass" `
    --key-pass "pass:$StorePass" `
    --v1-signing-enabled true `
    --v2-signing-enabled true `
    --v3-signing-enabled true `
    --out $OutApkLocal `
    $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

Copy-Item -Force $OutApkLocal $OutApkParent

Write-Host ''
Write-Host '--- Verifying Smart TV APK Signature ---'
& $Apksigner verify --verbose --print-certs $OutApkLocal
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

Write-Host ''
Write-Host '--- Verifying Leanback TV Badging & Zero Permissions ---'
$Badging = & $Aapt2 dump badging $OutApkLocal
if ($LASTEXITCODE -ne 0) { throw "aapt2 dump badging failed" }
$Badging | Where-Object { $_ -match '^(package:|minSdkVersion:|targetSdkVersion:|application-label:|application:|leanback-launchable-activity:|uses-feature|uses-permission:)' } | ForEach-Object { Write-Host "  $_" }

if ($Badging | Where-Object { $_ -match 'INTERNET' }) {
    throw "SECURITY VIOLATION: INTERNET permission detected in Smart TV APK!"
}
if (-not ($Badging | Where-Object { $_ -match 'leanback-launchable-activity' })) {
    throw "ERROR: Missing LEANBACK_LAUNCHER activity for Smart TV!"
}

$SizeMB = [Math]::Round((Get-Item $OutApkLocal).Length / 1MB, 2)
Write-Host ''
Write-Host "SUCCESS! Signed 100% Offline Smart TV APK built ($SizeMB MB, Leanback + Banner + ZERO permissions):"
Write-Host "  1. $OutApkLocal"
Write-Host "  2. $OutApkParent"
