# Frontend Başlatma Script (Windows PowerShell)
# Bu script React frontend uygulamasını başlatır

Write-Host "🚀 React Frontend Başlatılıyor..." -ForegroundColor Green
Write-Host "=================================="

# Frontend dizinine git
Set-Location frontend

# Node.js kontrolü
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js versiyonu: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js bulunamadı! Lütfen Node.js yükleyin." -ForegroundColor Red
    exit 1
}

# npm kontrolü
try {
    $npmVersion = npm --version
    Write-Host "✅ npm versiyonu: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm bulunamadı! Lütfen npm yükleyin." -ForegroundColor Red
    exit 1
}

# Bağımlılıkları kontrol et
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Bağımlılıklar yükleniyor..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Bağımlılık yükleme başarısız!" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Bağımlılıklar yüklendi!" -ForegroundColor Green
} else {
    Write-Host "✅ Bağımlılıklar mevcut" -ForegroundColor Green
}

# Environment dosyasını kontrol et
if (!(Test-Path ".env")) {
    Write-Host "⚙️ Environment dosyası oluşturuluyor..." -ForegroundColor Yellow
    "REACT_APP_API_URL=http://localhost:8080" | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✅ Environment dosyası oluşturuldu!" -ForegroundColor Green
}

Write-Host ""
Write-Host "🌐 Frontend başlatılıyor..." -ForegroundColor Blue
Write-Host "URL: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Çıkmak için Ctrl+C tuşlayın" -ForegroundColor Yellow
Write-Host ""

# React uygulamasını başlat
npm start
