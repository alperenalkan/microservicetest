# Mikroservis Log Monitoring PowerShell Script
# Bu script tüm servislerin loglarını takip eder

Write-Host "🔍 Mikroservis Log Monitoring Başlatılıyor..." -ForegroundColor Green
Write-Host "================================================"

# Log dizinini oluştur
if (!(Test-Path "logs")) {
    New-Item -ItemType Directory -Path "logs" -Force
    Write-Host "📁 Log dizini oluşturuldu: logs" -ForegroundColor Green
}

# Servis listesi
$services = @("eureka-server", "api-gateway", "auth-service", "user-service", "product-service", "order-service", "payment-service", "notification-service")

Write-Host "📊 Servis Durumu Kontrolü" -ForegroundColor Blue
Write-Host "================================"

# Her servis için log dosyasını kontrol et
foreach ($service in $services) {
    $logFile = "logs\$service.log"
    if (Test-Path $logFile) {
        Write-Host "✅ $service`: Log dosyası mevcut" -ForegroundColor Green
    } else {
        Write-Host "❌ $service`: Log dosyası bulunamadı" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "📋 Hata Logları (Son 10 satır)" -ForegroundColor Blue
Write-Host "=================================="

# Hata loglarını göster
foreach ($service in $services) {
    $errorLogFile = "logs\$service-error.log"
    if (Test-Path $errorLogFile) {
        Write-Host "🔴 $service Error Logs:" -ForegroundColor Yellow
        Get-Content $errorLogFile -Tail 10 -ErrorAction SilentlyContinue
        Write-Host ""
    }
}

Write-Host "📈 Canlı Log Takibi" -ForegroundColor Blue
Write-Host "======================"
Write-Host "Hangi servisin loglarını takip etmek istiyorsunuz?"
Write-Host ""

# Servis seçimi
$menu = @()
for ($i = 0; $i -lt $services.Length; $i++) {
    $menu += "$($i + 1). $($services[$i])"
}
$menu += "$($services.Length + 1). Tümü"
$menu += "$($services.Length + 2). Çıkış"

foreach ($item in $menu) {
    Write-Host $item
}

do {
    $choice = Read-Host "Seçiminizi yapın (1-$($services.Length + 2))"
    
    if ($choice -eq ($services.Length + 1)) {
        Write-Host "📊 Tüm servislerin logları takip ediliyor..." -ForegroundColor Green
        Write-Host "Çıkmak için Ctrl+C tuşlayın"
        Get-Content "logs\*.log" -Wait -ErrorAction SilentlyContinue
    }
    elseif ($choice -eq ($services.Length + 2)) {
        Write-Host "Çıkılıyor..."
        exit 0
    }
    elseif ($choice -ge 1 -and $choice -le $services.Length) {
        $selectedService = $services[$choice - 1]
        $logFile = "logs\$selectedService.log"
        if (Test-Path $logFile) {
            Write-Host "📊 $selectedService logları takip ediliyor..." -ForegroundColor Green
            Write-Host "Çıkmak için Ctrl+C tuşlayın"
            Get-Content $logFile -Wait -ErrorAction SilentlyContinue
        } else {
            Write-Host "❌ $selectedService log dosyası bulunamadı" -ForegroundColor Red
        }
    }
    else {
        Write-Host "Geçersiz seçim. Lütfen 1-$($services.Length + 2) arasında bir sayı girin." -ForegroundColor Red
    }
} while ($true)
