# Microservices Project

Bu proje, Spring Boot ve Spring Cloud teknolojileri kullanılarak geliştirilmiş bir mikroservis mimarisidir.

## Proje Yapısı

```
microservices-project/
│
├── api-gateway/           # Spring Cloud Gateway
├── auth-service/          # JWT + PostgreSQL
├── user-service/          # PostgreSQL
├── product-service/       # MongoDB
├── order-service/         # PostgreSQL
├── payment-service/       # Stripe
├── notification-service/  # Kafka + Email/SMS
├── common-lib/            # Ortak DTO'lar ve Exception'lar
└── docker-compose.yml     # Tüm servisleri ayağa kaldırmak için
```

## Servisler

### 1. API Gateway (Port: 8080)
- **Teknoloji**: Spring Cloud Gateway
- **Amaç**: Tüm servislere tek noktadan erişim
- **Özellikler**: Load balancing, routing, service discovery

### 2. Auth Service (Port: 8081)
- **Teknoloji**: Spring Boot + JWT + PostgreSQL
- **Amaç**: Kullanıcı kimlik doğrulama ve yetkilendirme
- **Özellikler**: 
  - Kullanıcı kaydı ve girişi
  - JWT token üretimi ve doğrulama
  - Şifre hashleme (BCrypt)

### 3. User Service (Port: 8082)
- **Teknoloji**: Spring Boot + PostgreSQL
- **Amaç**: Kullanıcı profil yönetimi
- **Özellikler**:
  - Kullanıcı profil CRUD işlemleri
  - Kişisel bilgi yönetimi

### 4. Product Service (Port: 8083)
- **Teknoloji**: Spring Boot + MongoDB
- **Amaç**: Ürün yönetimi
- **Özellikler**:
  - Ürün CRUD işlemleri
  - Kategori ve marka bazlı filtreleme
  - Stok yönetimi

### 5. Order Service (Port: 8084)
- **Teknoloji**: Spring Boot + PostgreSQL + Kafka
- **Amaç**: Sipariş yönetimi
- **Özellikler**:
  - Sipariş oluşturma ve yönetimi
  - Sipariş durumu takibi
  - Kafka event publishing

### 6. Payment Service (Port: 8085)
- **Teknoloji**: Spring Boot + PostgreSQL + Stripe
- **Amaç**: Ödeme işlemleri
- **Özellikler**:
  - Stripe entegrasyonu
  - Ödeme işleme ve iade
  - Ödeme geçmişi

### 7. Notification Service (Port: 8086)
- **Teknoloji**: Spring Boot + PostgreSQL + Kafka + Email
- **Amaç**: Bildirim yönetimi
- **Özellikler**:
  - Email bildirimleri
  - SMS bildirimleri (simülasyon)
  - Kafka event consuming
  - Push notification (simülasyon)

## Teknoloji Stack

- **Framework**: Spring Boot 2.7.14
- **Service Discovery**: Netflix Eureka
- **API Gateway**: Spring Cloud Gateway
- **Database**: PostgreSQL, MongoDB
- **Message Queue**: Apache Kafka
- **Authentication**: JWT
- **Payment**: Stripe
- **Containerization**: Docker, Docker Compose
- **Build Tool**: Maven

## Kurulum ve Çalıştırma

### Gereksinimler
- Java 17+
- Maven 3.6+
- Docker & Docker Compose
- PostgreSQL
- MongoDB
- Kafka

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd microservices-project
```

### 2. Maven ile Build
```bash
mvn clean install
```

### 3. Docker Compose ile Çalıştırma
```bash
docker-compose up -d
```

### 4. Manuel Çalıştırma
```bash
# 1. Eureka Server'ı başlatın
# 2. Veritabanlarını başlatın (PostgreSQL, MongoDB)
# 3. Kafka'yı başlatın
# 4. Her servisi sırasıyla başlatın:
mvn spring-boot:run -pl auth-service
mvn spring-boot:run -pl user-service
mvn spring-boot:run -pl product-service
mvn spring-boot:run -pl order-service
mvn spring-boot:run -pl payment-service
mvn spring-boot:run -pl notification-service
mvn spring-boot:run -pl api-gateway
```

## API Endpoints

### Auth Service
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `POST /api/auth/validate` - Token doğrulama

### User Service
- `GET /api/users/{userId}/profile` - Profil getir
- `POST /api/users/{userId}/profile` - Profil oluştur
- `PUT /api/users/{userId}/profile` - Profil güncelle

### Product Service
- `GET /api/products` - Tüm ürünleri getir
- `POST /api/products` - Ürün oluştur
- `GET /api/products/{id}` - Ürün getir
- `PUT /api/products/{id}` - Ürün güncelle

### Order Service
- `POST /api/orders` - Sipariş oluştur
- `GET /api/orders/{id}` - Sipariş getir
- `GET /api/orders/user/{userId}` - Kullanıcı siparişleri

### Payment Service
- `POST /api/payments` - Ödeme işle
- `GET /api/payments/{id}` - Ödeme getir
- `POST /api/payments/{id}/refund` - Ödeme iadesi

### Notification Service
- `POST /api/notifications` - Bildirim oluştur
- `GET /api/notifications/user/{userId}` - Kullanıcı bildirimleri

## Veritabanı Yapılandırması

### PostgreSQL Veritabanları
- `authdb` - Auth Service (Username: techpront, Password: 125322)
- `userdb` - User Service (Username: techpront, Password: 125322)
- `orderdb` - Order Service (Username: techpront, Password: 125322)
- `paymentdb` - Payment Service (Username: techpront, Password: 125322)
- `notificationdb` - Notification Service (Username: techpront, Password: 125322)

### MongoDB
- `productdb` - Product Service

## Environment Variables

### Auth Service
```yaml
jwt.secret: mySecretKey
jwt.expiration: 86400000
```

### Payment Service
```yaml
stripe.secret-key: sk_test_your_stripe_secret_key_here
```

### Notification Service
```yaml
spring.mail.username: your-email@gmail.com
spring.mail.password: your-app-password
```

## Service Discovery

Eureka Server: `http://localhost:8761`

Tüm servisler Eureka'ya kayıt olur ve birbirlerini keşfeder.

## Event-Driven Architecture

Kafka topics:
- `order-events` - Sipariş olayları
- `payment-events` - Ödeme olayları

## Monitoring ve Logging

- Spring Boot Actuator endpoints her serviste aktif
- Health checks: `http://localhost:{port}/actuator/health`
- Metrics: `http://localhost:{port}/actuator/metrics`

## Güvenlik

- JWT tabanlı authentication
- Password hashing (BCrypt)
- CORS yapılandırması
- API Gateway'de rate limiting (opsiyonel)

## Geliştirme Notları

1. **Common Library**: Ortak DTO'lar ve exception handler'lar
2. **Feign Client**: Servisler arası iletişim
3. **Circuit Breaker**: Hata toleransı (opsiyonel)
4. **Distributed Tracing**: Zipkin/Sleuth entegrasyonu (opsiyonel)

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
