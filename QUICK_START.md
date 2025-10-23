# 🚀 Quick Start Guide

## Hızlı Başlangıç

### 1. Sistemi Çalıştır
```bash
# Tüm servisleri build et
mvn clean install -DskipTests

# Docker ile başlat
docker-compose up -d
```

### 2. JWT Token Al
```bash
# Kullanıcı kaydı
curl -X POST http://localhost:8080/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'

# Login (Token al)
curl -X POST http://localhost:8080/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usernameOrEmail":"testuser","password":"password123"}'
```

### 3. API Test Et
```bash
# Token'ı değişkene ata (yukarıdaki response'dan)
TOKEN="YOUR_JWT_TOKEN_HERE"

# Ürün oluştur
curl -X POST http://localhost:8080/api/products/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Test Product","price":99.99,"stock":10,"category":"Test","brand":"TestBrand"}'

# Ürünleri listele
curl -X GET http://localhost:8080/api/products/products \
  -H "Authorization: Bearer $TOKEN"
```

## 🔗 Önemli URL'ler
- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080

## 🛑 Sistemi Durdur
```bash
docker-compose down
```

Detaylı bilgi için `README_MICROSERVICES.md` dosyasını inceleyin.
