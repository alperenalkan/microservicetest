# 📊 Mikroservis Logging Sistemi - Tam Rehber

Bu dokümantasyon, projenizdeki eksik logger yapısını tamamlamak için oluşturulmuş kapsamlı bir logging sistemini açıklar.

## 🔍 Problem Analizi

**Önceki Durum:**
- ❌ Logback konfigürasyon dosyaları yok
- ❌ Merkezi logging yapılandırması yok
- ❌ Log seviyeleri ve formatları tanımlanmamış
- ❌ Log dosyaları için yapılandırma yok
- ❌ Hata takibi için yapılandırma eksik

**Çözüm:**
- ✅ Her servis için detaylı logback konfigürasyonu
- ✅ Merkezi logging yapılandırması
- ✅ Hata takibi ve monitoring scriptleri
- ✅ Windows PowerShell ve Linux bash scriptleri
- ✅ Mac için özel scriptler

## 📁 Eklenen Dosyalar

### Logback Konfigürasyonları
- `auth-service/src/main/resources/logback-spring.xml`
- `order-service/src/main/resources/logback-spring.xml`
- `product-service/src/main/resources/logback-spring.xml`
- `user-service/src/main/resources/logback-spring.xml`
- `payment-service/src/main/resources/logback-spring.xml`
- `notification-service/src/main/resources/logback-spring.xml`
- `api-gateway/src/main/resources/logback-spring.xml`
- `eureka-server/src/main/resources/logback-spring.xml`

### Monitoring Scriptleri

#### Windows (PowerShell)
- `monitor-logs.ps1` - Log takibi
- `check-service-health.ps1` - Health check
- `start-with-logging.ps1` - Logging ile başlatma

#### Linux/Mac (Bash)
- `monitor-logs.sh` - Log takibi
- `check-service-health.sh` - Health check
- `start-with-logging.sh` - Logging ile başlatma

#### Mac Özel
- `monitor-logs-mac.sh` - Mac için log takibi
- `check-service-health-mac.sh` - Mac için health check
- `start-with-logging-mac.sh` - Mac için başlatma

### Konfigürasyon Dosyaları
- `logging-config.yml` - Merkezi logging konfigürasyonu
- `MAC_SETUP.md` - Mac kurulum rehberi

## 🚀 Kullanım

### Windows (PowerShell)

**1. Servisleri Logging ile Başlatma:**
```powershell
.\start-with-logging.ps1
```

**2. Log Takibi:**
```powershell
.\monitor-logs.ps1
```

**3. Health Check:**
```powershell
.\check-service-health.ps1
```

### Linux/Mac (Bash)

**1. Script'leri Çalıştırılabilir Yapma:**
```bash
chmod +x *.sh
```

**2. Servisleri Logging ile Başlatma:**
```bash
./start-with-logging.sh
```

**3. Log Takibi:**
```bash
./monitor-logs.sh
```

**4. Health Check:**
```bash
./check-service-health.sh
```

### Mac Özel

**1. Script'leri Çalıştırılabilir Yapma:**
```bash
chmod +x *-mac.sh
```

**2. Servisleri Logging ile Başlatma:**
```bash
./start-with-logging-mac.sh
```

**3. Log Takibi:**
```bash
./monitor-logs-mac.sh
```

**4. Health Check:**
```bash
./check-service-health-mac.sh
```

## 📊 Log Yapısı

### Log Dosyaları
```
logs/
├── auth-service.log
├── auth-service-error.log
├── order-service.log
├── order-service-error.log
├── product-service.log
├── product-service-error.log
├── user-service.log
├── user-service-error.log
├── payment-service.log
├── payment-service-error.log
├── notification-service.log
├── notification-service-error.log
├── api-gateway.log
├── api-gateway-error.log
├── eureka-server.log
└── eureka-server-error.log
```

### Log Seviyeleri
- **ERROR**: Kritik hatalar (ayrı dosyada)
- **WARN**: Uyarılar
- **INFO**: Genel bilgiler
- **DEBUG**: Detaylı debug bilgileri
- **TRACE**: En detaylı bilgiler

### Log Formatı
```
2024-01-15 10:30:45.123 [http-nio-8081-exec-1] INFO  [auth-service] c.t.a.service.AuthService - User successfully registered with ID: 123
```

## 🔧 Logging Özellikleri

### 1. Otomatik Log Rotation
- Maksimum dosya boyutu: 10MB
- Maksimum geçmiş: 30 gün
- Toplam boyut sınırı: 1GB

### 2. Hata Takibi
- Tüm ERROR seviyesindeki loglar ayrı dosyalarda
- Hata logları 500MB'a kadar saklanır

### 3. Service Discovery Logs
- Eureka kayıt/çıkış logları
- Service discovery durumu

### 4. Database Logs
- SQL sorguları (DEBUG seviyesinde)
- Hibernate SQL binding (TRACE seviyesinde)

### 5. Business Logic Logs
- Her servisin kendi business logic logları
- DEBUG seviyesinde detaylı bilgi

## 📈 Monitoring

### Actuator Endpoints
Her serviste aşağıdaki endpoint'ler aktif:
- `/actuator/health` - Servis sağlık durumu
- `/actuator/info` - Servis bilgileri
- `/actuator/metrics` - Metrikler
- `/actuator/loggers` - Logger konfigürasyonu

### Health Check URL'leri
- Eureka Dashboard: http://localhost:8761
- Auth Service: http://localhost:8081/actuator/health
- User Service: http://localhost:8082/actuator/health
- Product Service: http://localhost:8083/actuator/health
- Order Service: http://localhost:8084/actuator/health
- Payment Service: http://localhost:8085/actuator/health
- Notification Service: http://localhost:8086/actuator/health
- API Gateway: http://localhost:8080/actuator/health

## 🛠️ Troubleshooting

### Servis Başlamıyor
1. Log dosyalarını kontrol edin: `logs/[service-name].log`
2. Hata loglarını kontrol edin: `logs/[service-name]-error.log`
3. Port çakışması olup olmadığını kontrol edin

### Log Dosyaları Oluşmuyor
1. `logs` dizininin oluşturulduğundan emin olun
2. Yazma izinlerini kontrol edin
3. Disk alanının yeterli olduğundan emin olun

### Performance Sorunları
1. Log seviyelerini INFO'ya düşürün
2. Log rotation ayarlarını kontrol edin
3. Disk I/O performansını kontrol edin

## 📚 Yararlı Komutlar

### Windows (PowerShell)

**Log Takibi:**
```powershell
# Tüm logları takip et
Get-Content logs\*.log -Wait

# Belirli servis logu
Get-Content logs\auth-service.log -Wait

# Hata logları
Get-Content logs\*-error.log -Tail 20

# Son 100 satır
Get-Content logs\auth-service.log -Tail 100
```

**Log Filtreleme:**
```powershell
# Sadece ERROR logları
Select-String "ERROR" logs\auth-service.log

# Belirli kullanıcı logları
Select-String "user123" logs\auth-service.log

# Zaman aralığı
Select-String "2024-01-15 10:" logs\auth-service.log
```

### Linux/Mac (Bash)

**Log Takibi:**
```bash
# Tüm logları takip et
tail -f logs/*.log

# Belirli servis logu
tail -f logs/auth-service.log

# Hata logları
tail -f logs/*-error.log

# Son 100 satır
tail -n 100 logs/auth-service.log
```

**Log Filtreleme:**
```bash
# Sadece ERROR logları
grep "ERROR" logs/auth-service.log

# Belirli kullanıcı logları
grep "user123" logs/auth-service.log

# Zaman aralığı
grep "2024-01-15 10:" logs/auth-service.log
```

**Log Analizi:**
```bash
# En çok hata veren servis
grep -c "ERROR" logs/*.log | sort -nr

# Son 1 saatteki loglar
find logs -name "*.log" -mmin -60 -exec tail -f {} \;

# Log dosyası boyutları
ls -lh logs/*.log
```

### Mac Özel Komutlar

**Port Kontrolü:**
```bash
# Port kontrolü
lsof -i :8081

# Tüm Java process'leri
ps aux | grep java

# Belirli portu kullanan process
lsof -i :8081

# Process'i sonlandır
kill -9 PID
```

**Homebrew ile Ek Araçlar:**
```bash
# Log analiz araçları
brew install jq
brew install bat

# Network monitoring
brew install nmap
```

## 🍎 Mac'e Özel Özellikler

### Terminal.app Entegrasyonu
- Her servis ayrı Terminal penceresinde açılır
- Pencere başlıkları servis adını gösterir
- Her pencerede servis adı ve durumu görünür

### Native Unix Komutları
- `lsof` - Port kontrolü
- `ps` - Process kontrolü
- `grep` - Log filtreleme
- `tail` - Log takibi

### iTerm2 ile Gelişmiş Terminal
- Split panes ile birden fazla log takibi
- Hotkey'ler ile hızlı erişim
- Custom profiles

## 🎯 Hızlı Başlangıç

### Windows
```powershell
# 1. Servisleri başlat
.\start-with-logging.ps1

# 2. 30-60 saniye bekle

# 3. Health check yap
.\check-service-health.ps1

# 4. Log takibi yap
.\monitor-logs.ps1
```

### Linux/Mac
```bash
# 1. Script'leri çalıştırılabilir yap
chmod +x *.sh

# 2. Servisleri başlat
./start-with-logging.sh

# 3. 30-60 saniye bekle

# 4. Health check yap
./check-service-health.sh

# 5. Log takibi yap
./monitor-logs.sh
```

### Mac Özel
```bash
# 1. Script'leri çalıştırılabilir yap
chmod +x *-mac.sh

# 2. Servisleri başlat
./start-with-logging-mac.sh

# 3. 30-60 saniye bekle

# 4. Health check yap
./check-service-health-mac.sh

# 5. Log takibi yap
./monitor-logs-mac.sh
```

## 🎉 Sonuç

Bu logging sistemi ile artık:
- ✅ Hangi servisin patladığını görebilirsiniz
- ✅ Hata detaylarını takip edebilirsiniz
- ✅ Performance sorunlarını tespit edebilirsiniz
- ✅ Business logic akışını izleyebilirsiniz
- ✅ Database sorgularını debug edebilirsiniz
- ✅ Service discovery durumunu takip edebilirsiniz

**Önemli:** Servisleri başlattıktan sonra 30-60 saniye bekleyin, ardından monitoring scriptlerini kullanarak durumu kontrol edin.

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. Log dosyalarını kontrol edin
2. Health check scriptini çalıştırın
3. Port çakışması olup olmadığını kontrol edin
4. Disk alanının yeterli olduğundan emin olun

**Başarılı mikroservis monitoring için:** Bu rehberi takip edin ve düzenli olarak log dosyalarını kontrol edin! 🚀
