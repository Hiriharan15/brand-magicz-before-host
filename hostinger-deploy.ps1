Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Brand Magicz - Hostinger Deployment" -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Building the Next.js static export..." -ForegroundColor Green
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed! Please check the errors above." -ForegroundColor Red
    exit $LASTEXITCODE
}

Write-Host "2. Preparing the zip file..." -ForegroundColor Green
$outFolder = "out"
$zipFile = "hostinger-deploy.zip"

if (Test-Path $zipFile) {
    Remove-Item $zipFile -Force
}

# Compress the contents of the out folder
Compress-Archive -Path "$outFolder\*" -DestinationPath $zipFile -Force

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Deployment package ready: $zipFile" -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps for Hostinger:"
Write-Host "1. Log in to your Hostinger hPanel."
Write-Host "2. Go to File Manager -> public_html."
Write-Host "3. Upload '$zipFile'."
Write-Host "4. Right-click the uploaded zip file and select 'Extract'."
Write-Host "5. Make sure the files (like index.html) are directly inside public_html, not in an 'out' subfolder."
Write-Host ""
Write-Host "Done! Press any key to exit..."
$Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown") | Out-Null
