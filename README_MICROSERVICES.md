# 🚀 Microservices E-Commerce System

Bu proje, Spring Boot, Docker, ve microservices mimarisi kullanarak geliştirilmiş bir e-ticaret sistemidir.

## 📋 Sistem Bileşenleri

### 🔧 Infrastructure Services
- **Eureka Server** (Port: 8761) - Service Discovery
- **API Gateway** (Port: 8080) - Ana giriş noktası
- **PostgreSQL** - Veritabanları (5 ayrı database)
- **MongoDB** - Product service için
- **Kafka + Zookeeper** - Message queuing

### 🏢 Business Services
- **Auth Service** (Port: 8081) - Kimlik doğrulama ve JWT
- **User Service** (Port: 8082) - Kullanıcı profilleri
- **Product Service** (Port: 8083) - Ürün yönetimi
- **Order Service** (Port: 8084) - Sipariş yönetimi
- **Payment Service** (Port: 8085) - Ödeme işlemleri
- **Notification Service** (Port: 8086) - Bildirim sistemi

## 🚀 Sistem Çalıştırma

### Ön Gereksinimler
- Java 17
- Maven 3.6+
- Docker & Docker Compose

### 1. Projeyi Build Etme
```bash
# Tüm servisleri build et
mvn clean install -DskipTests
```

### 2. Docker ile Çalıştırma
```bash
# Tüm servisleri Docker'da başlat
docker-compose up -d

# Servisleri durdur
docker-compose down

# Logları görüntüle
docker-compose logs -f [service-name]
```

### 3. Manuel Çalıştırma (Geliştirme için)
```bash
# Eureka Server'ı başlat
mvn spring-boot:run -pl eureka-server

# Diğer servisleri sırayla başlat (Eureka'dan sonra)
mvn spring-boot:run -pl auth-service
mvn spring-boot:run -pl user-service
mvn spring-boot:run -pl product-service
mvn spring-boot:run -pl order-service
mvn spring-boot:run -pl payment-service
mvn spring-boot:run -pl notification-service
mvn spring-boot:run -pl api-gateway
```

## 🔐 JWT Authentication & Authorization

### Token Alma (Login)
```bash
# Kullanıcı kaydı
curl -X POST http://localhost:8080/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'

# Login (Token alma)
curl -X POST http://localhost:8080/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "testuser",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "username": "testuser",
    "email": "test@example.com",
    "role": "USER"
  }
}
```

### Token Doğrulama
```bash
# Token doğrulama
curl -X POST http://localhost:8080/api/auth/auth/validate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📊 API Endpoints & CRUD Operations

### 🔐 Auth Service (`/api/auth/auth/`)

#### POST - Kullanıcı Kaydı
```bash
curl -X POST http://localhost:8080/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### POST - Login
```bash
curl -X POST http://localhost:8080/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "john_doe",
    "password": "securePassword123"
  }'
```

### 👤 User Service (`/api/users/users/`)

#### POST - Profil Oluşturma
```bash
curl -X POST http://localhost:8080/api/users/users/1/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "country": "USA",
    "postalCode": "10001",
    "dateOfBirth": "1990-01-01T00:00:00",
    "profilePicture": "https://example.com/photo.jpg"
  }'
```

#### GET - Profil Getirme
```bash
curl -X GET http://localhost:8080/api/users/users/1/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### PUT - Profil Güncelleme
```bash
curl -X PUT http://localhost:8080/api/users/users/1/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "firstName": "John Updated",
    "lastName": "Doe",
    "phoneNumber": "+1234567890",
    "address": "456 Updated St",
    "city": "New York",
    "country": "USA",
    "postalCode": "10001"
  }'
```

#### GET - Tüm Profiller
```bash
curl -X GET http://localhost:8080/api/users/users/profiles \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### DELETE - Profil Silme
```bash
curl -X DELETE http://localhost:8080/api/users/users/1/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 🛍️ Product Service (`/api/products/products/`)

#### POST - Ürün Oluşturma
```bash
curl -X POST http://localhost:8080/api/products/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest iPhone model",
    "price": 999.99,
    "stock": 50,
    "category": "Electronics",
    "brand": "Apple",
    "sku": "IPH15-001",
    "active": true,
    "images": [
      "https://example.com/iphone1.jpg",
      "https://example.com/iphone2.jpg"
    ]
  }'
```

#### GET - Tüm Ürünler
```bash
curl -X GET http://localhost:8080/api/products/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Ürün Detayı
```bash
curl -X GET http://localhost:8080/api/products/products/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### PUT - Ürün Güncelleme
```bash
curl -X PUT http://localhost:8080/api/products/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "iPhone 15 Pro",
    "description": "Updated iPhone model",
    "price": 1099.99,
    "stock": 30,
    "category": "Electronics",
    "brand": "Apple",
    "sku": "IPH15-PRO-001",
    "active": true
  }'
```

#### DELETE - Ürün Silme
```bash
curl -X DELETE http://localhost:8080/api/products/products/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Kategoriye Göre Ürünler
```bash
curl -X GET http://localhost:8080/api/products/products/category/Electronics \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Markaya Göre Ürünler
```bash
curl -X GET http://localhost:8080/api/products/products/brand/Apple \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Ürün Arama
```bash
curl -X GET "http://localhost:8080/api/products/products/search?name=iPhone" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### PUT - Stok Güncelleme
```bash
curl -X PUT http://localhost:8080/api/products/products/PRODUCT_ID/stock?stock=100 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 🛒 Order Service (`/api/orders/orders/`)

#### POST - Sipariş Oluşturma
```bash
curl -X POST http://localhost:8080/api/orders/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "userId": 1,
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "notes": "Please deliver carefully",
    "orderItems": [
      {
        "productId": "PRODUCT_ID_1",
        "quantity": 2
      },
      {
        "productId": "PRODUCT_ID_2",
        "quantity": 1
      }
    ]
  }'
```

#### GET - Sipariş Detayı
```bash
curl -X GET http://localhost:8080/api/orders/orders/ORDER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Kullanıcının Siparişleri
```bash
curl -X GET http://localhost:8080/api/orders/orders/user/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Tüm Siparişler
```bash
curl -X GET http://localhost:8080/api/orders/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### PUT - Sipariş Durumu Güncelleme
```bash
curl -X PUT http://localhost:8080/api/orders/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "SHIPPED"
  }'
```

### 💳 Payment Service (`/api/payments/payments/`)

#### POST - Ödeme Oluşturma
```bash
curl -X POST http://localhost:8080/api/payments/payments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "orderId": "ORDER_ID",
    "amount": 199.99,
    "paymentMethod": "CREDIT_CARD",
    "cardNumber": "4111111111111111",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "cvv": "123",
    "cardholderName": "John Doe"
  }'
```

#### GET - Ödeme Detayı
```bash
curl -X GET http://localhost:8080/api/payments/payments/PAYMENT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### GET - Kullanıcının Ödemeleri
```bash
curl -X GET http://localhost:8080/api/payments/payments/user/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 🔔 Notification Service (`/api/notifications/notifications/`)

#### POST - Bildirim Oluşturma
```bash
curl -X POST http://localhost:8080/api/notifications/notifications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "userId": 1,
    "title": "Order Confirmed",
    "message": "Your order has been confirmed and is being processed.",
    "type": "ORDER_UPDATE"
  }'
```

#### GET - Kullanıcının Bildirimleri
```bash
curl -X GET http://localhost:8080/api/notifications/notifications/user/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### PUT - Bildirimi Okundu Olarak İşaretle
```bash
curl -X PUT http://localhost:8080/api/notifications/notifications/NOTIFICATION_ID/read \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔧 Sistem Yönetimi

### Docker Container Yönetimi
```bash
# Tüm container'ları görüntüle
docker ps

# Belirli bir servisi restart et
docker-compose restart [service-name]

# Container loglarını görüntüle
docker logs [container-name] -f

# Container içine gir
docker exec -it [container-name] bash
```

### Veritabanı Bağlantıları
- **Auth DB**: `localhost:5437`
- **User DB**: `localhost:5433`
- **Order DB**: `localhost:5434`
- **Payment DB**: `localhost:5435`
- **Notification DB**: `localhost:5436`
- **MongoDB**: `localhost:27017`

### Eureka Dashboard
- **URL**: http://localhost:8761
- Kayıtlı servisleri görüntüleme ve monitoring

### Kafka Topics
```bash
# Kafka container'ına gir
docker exec -it kafka bash

# Topic listesi
kafka-topics --bootstrap-server localhost:9092 --list

# Topic oluştur
kafka-topics --bootstrap-server localhost:9092 --create --topic order-events
```

## 🐛 Troubleshooting

### Servis Başlamıyor
1. Port çakışması kontrolü: `lsof -i :PORT_NUMBER`
2. Docker container logları: `docker logs [container-name]`
3. Eureka kayıt durumu kontrolü

### JWT Token Hatası
1. Token'ın geçerliliğini kontrol et
2. Authorization header'ının doğru formatını kontrol et: `Bearer TOKEN`
3. Token'ın süresi dolmuş olabilir

### Database Bağlantı Hatası
1. PostgreSQL container'larının çalıştığını kontrol et
2. Database connection string'lerini kontrol et
3. Database'lerin oluşturulduğunu kontrol et

## 📝 Örnek Test Senaryosu

```bash
# 1. Kullanıcı kaydı
curl -X POST http://localhost:8080/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'

# 2. Login (Token al)
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usernameOrEmail":"testuser","password":"password123"}' | jq -r '.data.token')

# 3. Ürün oluştur
curl -X POST http://localhost:8080/api/products/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Test Product","description":"Test Description","price":99.99,"stock":10,"category":"Test","brand":"TestBrand"}'

# 4. Ürünleri listele
curl -X GET http://localhost:8080/api/products/products \
  -H "Authorization: Bearer $TOKEN"
```

## 🔗 Faydalı Linkler

- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Swagger UI**: Her servis için `/swagger-ui.html` (eğer aktifse)

---

**Not**: Bu sistem geliştirme ortamı için tasarlanmıştır. Production ortamında güvenlik, monitoring ve logging konularında ek yapılandırmalar gerekebilir.
