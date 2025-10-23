# Mikroservis Health Check PowerShell Script
# Bu script tüm servislerin sağlık durumunu kontrol eder

Write-Host "🏥 Mikroservis Health Check Başlatılıyor..." -ForegroundColor Green
Write-Host "=========================================="

# Servis portları
$services = @{
    "eureka-server" = 8761
    "api-gateway" = 8080
    "auth-service" = 8081
    "user-service" = 8082
    "product-service" = 8083
    "order-service" = 8084
    "payment-service" = 8085
    "notification-service" = 8086
}

Write-Host "🔍 Servis Durumu Kontrolü" -ForegroundColor Blue
Write-Host "================================"

# Her servis için health check
foreach ($service in $services.Keys) {
    $port = $services[$service]
    
    Write-Host "Kontrol ediliyor: $service (Port: $port)..." -NoNewline
    
    # Port kontrolü
    $connection = Test-NetConnection -ComputerName localhost -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    
    if ($connection) {
        Write-Host " ✅ Port açık" -ForegroundColor Green
        
        # HTTP health check
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:$port/actuator/health" -TimeoutSec 5 -ErrorAction Stop
            if ($response.StatusCode -eq 200) {
                Write-Host "   ✅ Health check başarılı" -ForegroundColor Green
            } else {
                Write-Host "   ⚠️  Health endpoint yanıt vermiyor" -ForegroundColor Yellow
            }
        } catch {
            Write-Host "   ⚠️  Health endpoint yanıt vermiyor" -ForegroundColor Yellow
        }
    } else {
        Write-Host " ❌ Port kapalı" -ForegroundColor Red
    }
    Write-Host ""
}

Write-Host "📊 Eureka Server Dashboard" -ForegroundColor Blue
Write-Host "=============================="
Write-Host "Eureka Dashboard: http://localhost:8761"
Write-Host ""

Write-Host "📋 Log Dosyaları Kontrolü" -ForegroundColor Blue
Write-Host "============================="

# Log dosyalarını kontrol et
foreach ($service in $services.Keys) {
    $logFile = "logs\$service.log"
    if (Test-Path $logFile) {
        $size = (Get-Item $logFile).Length
        $sizeMB = [math]::Round($size / 1MB, 2)
        $lines = (Get-Content $logFile | Measure-Object -Line).Lines
        Write-Host "✅ $service`: ${sizeMB}MB ($lines satır)" -ForegroundColor Green
    } else {
        Write-Host "❌ $service`: Log dosyası bulunamadı" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "🔧 Yararlı Komutlar" -ForegroundColor Blue
Write-Host "======================"
Write-Host "• Tüm logları takip et: Get-Content logs\*.log -Wait"
Write-Host "• Hata loglarını gör: Get-Content logs\*-error.log -Tail 20"
Write-Host "• Belirli servis logu: Get-Content logs\[service-name].log -Wait"
Write-Host "• Log temizle: Remove-Item logs\*.log"
Write-Host ""

Write-Host "✅ Health check tamamlandı" -ForegroundColor Green
