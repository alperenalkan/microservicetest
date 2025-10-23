# Mikroservisleri Logging ile Başlatma PowerShell Script
# Bu script tüm servisleri logging konfigürasyonu ile başlatır

Write-Host "🚀 Mikroservisleri Logging ile Başlatılıyor..." -ForegroundColor Green
Write-Host "============================================="

# Log dizinini oluştur
if (!(Test-Path "logs")) {
    New-Item -ItemType Directory -Path "logs" -Force
    Write-Host "📁 Log dizini oluşturuldu: logs" -ForegroundColor Green
}

# Servis başlatma sırası
$services = @("eureka-server", "auth-service", "user-service", "product-service", "order-service", "payment-service", "notification-service", "api-gateway")

Write-Host "🔄 Servisler başlatılıyor..." -ForegroundColor Blue
Write-Host "================================"

# Her servisi ayrı PowerShell penceresinde başlat
foreach ($service in $services) {
    Write-Host "🚀 $service başlatılıyor..." -ForegroundColor Yellow
    
    # PowerShell ile servisi başlat
    $scriptBlock = {
        param($serviceName)
        Write-Host "🚀 $serviceName başlatılıyor..." -ForegroundColor Green
        Set-Location $serviceName
        mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Dlogging.config=src/main/resources/logback-spring.xml" 2>&1 | Tee-Object -FilePath "../logs/$serviceName.log"
        Write-Host "❌ $serviceName durdu" -ForegroundColor Red
        Read-Host "Devam etmek için Enter tuşlayın..."
    }
    
    Start-Process powershell -ArgumentList "-Command", "& {$scriptBlock} '$service'"
    
    # Servisler arası bekleme
    Start-Sleep -Seconds 5
}

Write-Host "✅ Tüm servisler başlatıldı" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Monitoring Komutları" -ForegroundColor Blue
Write-Host "========================"
Write-Host "• Log takibi: .\monitor-logs.ps1"
Write-Host "• Health check: .\check-service-health.ps1"
Write-Host "• Eureka Dashboard: http://localhost:8761"
Write-Host "• API Gateway: http://localhost:8080"
Write-Host ""

Write-Host "⚠️  Servislerin tamamen başlaması için 30-60 saniye bekleyin" -ForegroundColor Yellow
