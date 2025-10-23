# 🔍 Service Discovery - Netflix Eureka

Bu dokümanda microservices projesindeki service discovery yapısının nasıl çalıştığını detaylı olarak açıklayacağım.

## 📋 İçindekiler

1. [Service Discovery Nedir?](#service-discovery-nedir)
2. [Netflix Eureka Mimarisi](#netflix-eureka-mimarisi)
3. [Eureka Server Konfigürasyonu](#eureka-server-konfigürasyonu)
4. [Mikroservis Kayıt Süreci](#mikroservis-kayıt-süreci)
5. [Service Discovery Kullanımı](#service-discovery-kullanımı)
6. [API Gateway ile Entegrasyon](#api-gateway-ile-entegrasyon)
7. [Mikroservisler Arası İletişim](#mikroservisler-arası-iletişim)
8. [Monitoring ve Dashboard](#monitoring-ve-dashboard)
9. [Konfigürasyon Örnekleri](#konfigürasyon-örnekleri)
10. [Troubleshooting](#troubleshooting)

---

## Service Discovery Nedir?

**Service Discovery**, mikroservis mimarisinde servislerin birbirlerini dinamik olarak bulmasını sağlayan bir mekanizmadır. Geleneksel monolitik uygulamalarda servisler aynı process içinde çalışırken, mikroservislerde her servis ayrı bir process olarak çalışır ve network üzerinden iletişim kurar.

### 🎯 Avantajları

- **Dinamik Servis Keşfi**: IP/Port bilgilerini hardcode etmeye gerek yok
- **Load Balancing**: Otomatik yük dengeleme
- **Fault Tolerance**: Başarısız servisleri otomatik devre dışı bırakma
- **Scalability**: Servis instance'larını kolayca ekleme/çıkarma
- **Health Monitoring**: Servis durumlarını sürekli takip etme

---

## Netflix Eureka Mimarisi

```
┌─────────────────────────────────────────────────────────────────┐
│                        Eureka Server                           │
│                      (Port: 8761)                              │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Service Registry                           │   │
│  │  • auth-service: [instance1, instance2]                │   │
│  │  • user-service: [instance1]                           │   │
│  │  • product-service: [instance1]                        │   │
│  │  • order-service: [instance1]                          │   │
│  │  • payment-service: [instance1]                        │   │
│  │  • notification-service: [instance1]                   │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ Service Registration
                                │ & Discovery
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
┌───────▼────────┐    ┌─────────▼─────────┐    ┌───────▼────────┐
│  API Gateway   │    │   Microservices   │    │  Microservices │
│  (Port: 8080)  │    │                   │    │                │
│                │    │  • auth-service   │    │  • user-service│
│  Routes:       │    │    (Port: 8081)   │    │    (Port: 8082)│
│  /api/auth/*   │    │  • product-service│    │  • order-service│
│  /api/users/*  │    │    (Port: 8083)   │    │    (Port: 8084)│
│  /api/products/*│   │                   │    │  • payment-svc │
│  /api/orders/* │    │                   │    │    (Port: 8085)│
│  /api/payments/*│   │                   │    │  • notification│
│  /api/notifications/*│                   │    │    (Port: 8086)│
└────────────────┘    └───────────────────┘    └────────────────┘
```

---

## Eureka Server Konfigürasyonu

### 🏗️ Eureka Server Kurulumu

**Dosya:** `eureka-server/src/main/resources/application.yml`

```yaml
server:
  port: 8761

spring:
  application:
    name: eureka-server

eureka:
  instance:
    hostname: localhost
  client:
    # Eureka Server kendi kendine kayıt olmaz
    register-with-eureka: false
    # Registry'yi çekmez
    fetch-registry: false
    service-url:
      defaultZone: http://${eureka.instance.hostname}:${server.port}/eureka/
  server:
    # Boş registry ile bekleme süresini kısalt
    wait-time-in-ms-when-sync-empty: 0
```

### 🚀 Eureka Server Başlatma

```java
@SpringBootApplication
@EnableEurekaServer  // Eureka Server'ı aktif et
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}
```

### 📊 Eureka Dashboard

Eureka Server başladıktan sonra dashboard'a erişebilirsiniz:
- **URL:** http://localhost:8761
- **Görüntülenen Bilgiler:**
  - Kayıtlı servisler
  - Servis instance'ları
  - Servis durumları (UP/DOWN)
  - Servis metrikleri

---

## Mikroservis Kayıt Süreci

### 📝 Servis Kayıt Konfigürasyonu

Her mikroservis Eureka'ya kayıt olmak için aşağıdaki konfigürasyonu kullanır:

```yaml
# Örnek: auth-service/src/main/resources/application.yml
server:
  port: 8081

spring:
  application:
    name: auth-service  # Eureka'daki servis adı

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
    register-with-eureka: true   # Eureka'ya kayıt ol
    fetch-registry: true         # Registry'yi çek
  instance:
    prefer-ip-address: true      # IP adresi kullan
    lease-renewal-interval-in-seconds: 30      # Heartbeat sıklığı
    lease-expiration-duration-in-seconds: 90   # Timeout süresi
```

### 🔄 Kayıt Süreci Adımları

1. **Servis Başlatma**
   ```bash
   mvn spring-boot:run -pl auth-service
   ```

2. **Eureka Client Aktivasyonu**
   ```java
   @SpringBootApplication
   @EnableEurekaClient  // Spring Boot 2.7.x için gerekli
   public class AuthServiceApplication {
       public static void main(String[] args) {
           SpringApplication.run(AuthServiceApplication.class, args);
       }
   }
   ```

3. **Otomatik Kayıt**
   - Servis başladığında Eureka Server'a kayıt isteği gönderir
   - Eureka Server servisi registry'ye ekler
   - Servis "UP" durumuna geçer

4. **Heartbeat Mekanizması**
   - Her 30 saniyede bir Eureka Server'a heartbeat gönderir
   - 90 saniye heartbeat gelmezse servis "DOWN" olarak işaretlenir

### 📋 Servis Adlandırma Konvansiyonu

```yaml
# Her servis benzersiz bir adla kayıt olur
spring:
  application:
    name: auth-service        # Eureka'daki servis adı
    name: user-service        # Eureka'daki servis adı
    name: product-service     # Eureka'daki servis adı
    name: order-service       # Eureka'daki servis adı
    name: payment-service     # Eureka'daki servis adı
    name: notification-service # Eureka'daki servis adı
```

---

## Service Discovery Kullanımı

### 🔍 Servis Bulma Yöntemleri

#### 1. Spring Cloud Gateway ile
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: auth-service
          uri: lb://auth-service  # Load balancer + service discovery
          predicates:
            - Path=/api/auth/**
          filters:
            - StripPrefix=2
```

**`lb://auth-service` Açıklaması:**
- `lb:` = Load Balancer
- `auth-service` = Eureka'daki servis adı
- Gateway, Eureka'dan servis adreslerini alır
- Otomatik load balancing yapar

#### 2. Feign Client ile
```java
@FeignClient(name = "product-service")
public interface ProductServiceClient {
    @GetMapping("/products/{id}")
    ProductDto getProduct(@PathVariable String id);
}
```

**Çalışma Prensibi:**
1. Feign Client `product-service` adını arar
2. Eureka'dan servis adreslerini alır
3. HTTP isteği gönderir
4. Load balancing otomatik olarak yapılır

#### 3. RestTemplate ile
```java
@Service
public class OrderService {
    
    @Autowired
    private DiscoveryClient discoveryClient;
    
    public String callUserService() {
        List<ServiceInstance> instances = discoveryClient.getInstances("user-service");
        ServiceInstance instance = instances.get(0);
        String url = "http://" + instance.getHost() + ":" + instance.getPort() + "/users";
        // HTTP isteği gönder
    }
}
```

---

## API Gateway ile Entegrasyon

### 🚪 Gateway Routing Konfigürasyonu

**Dosya:** `api-gateway/src/main/resources/application.yml`

```yaml
spring:
  cloud:
    gateway:
      routes:
        # Auth Service Route
        - id: auth-service
          uri: lb://auth-service
          predicates:
            - Path=/api/auth/**
          filters:
            - StripPrefix=2
            
        # User Service Route
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/users/**
          filters:
            - StripPrefix=2
            
        # Product Service Route
        - id: product-service
          uri: lb://product-service
          predicates:
            - Path=/api/products/**
          filters:
            - StripPrefix=2
            
        # Order Service Route
        - id: order-service
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=2
            
        # Payment Service Route
        - id: payment-service
          uri: lb://payment-service
          predicates:
            - Path=/api/payments/**
          filters:
            - StripPrefix=2
            
        # Notification Service Route
        - id: notification-service
          uri: lb://notification-service
          predicates:
            - Path=/api/notifications/**
          filters:
            - StripPrefix=2
```

### 🔄 Request Flow

```
Client Request: GET /api/users/123/profile
        ↓
API Gateway (Port: 8080)
        ↓
Route Match: /api/users/** → user-service
        ↓
Service Discovery: lb://user-service
        ↓
Eureka Registry: user-service instances
        ↓
Load Balancer: Select instance
        ↓
User Service (Port: 8082): GET /users/123/profile
        ↓
Response back to client
```

---

## Mikroservisler Arası İletişim

### 🔗 Feign Client Kullanımı

**Örnek:** Order Service, Product Service'i çağırıyor

```java
// order-service/src/main/java/com/tpe/order/service/ProductServiceClient.java
@FeignClient(name = "product-service")
public interface ProductServiceClient {
    @GetMapping("/products/{id}")
    OrderService.ProductDto getProduct(@PathVariable String id);
}

// order-service/src/main/java/com/tpe/order/config/FeignConfig.java
@Configuration
@EnableFeignClients
public class FeignConfig {
}
```

**Konfigürasyon:**
```yaml
# order-service/src/main/resources/application.yml
feign:
  client:
    config:
      default:
        connectTimeout: 5000
        readTimeout: 5000
```

### 📡 Service-to-Service Communication Flow

```
Order Service
    ↓
Feign Client: ProductServiceClient.getProduct(id)
    ↓
Service Discovery: product-service
    ↓
Eureka Registry: product-service instances
    ↓
Load Balancer: Select healthy instance
    ↓
Product Service: GET /products/{id}
    ↓
Response: ProductDto
    ↓
Order Service: Process response
```

---

## Monitoring ve Dashboard

### 📊 Eureka Dashboard

**URL:** http://localhost:8761

**Dashboard Özellikleri:**
- **Instances**: Kayıtlı servis instance'ları
- **General Info**: Registry bilgileri
- **System Status**: Eureka Server durumu
- **DS Replicas**: Replica bilgileri

### 🔍 Health Check Endpoints

Her serviste Spring Boot Actuator aktif:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics
```

**Health Check URLs:**
- http://localhost:8081/actuator/health (Auth Service)
- http://localhost:8082/actuator/health (User Service)
- http://localhost:8083/actuator/health (Product Service)
- http://localhost:8084/actuator/health (Order Service)
- http://localhost:8085/actuator/health (Payment Service)
- http://localhost:8086/actuator/health (Notification Service)

---

## Konfigürasyon Örnekleri

### ⚙️ Detaylı Eureka Konfigürasyonu

```yaml
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
    register-with-eureka: true
    fetch-registry: true
    registry-fetch-interval-seconds: 30
  instance:
    prefer-ip-address: true
    ip-address: ${spring.cloud.client.ip-address}
    instance-id: ${spring.application.name}:${spring.application.instance_id:${server.port}}
    lease-renewal-interval-in-seconds: 30
    lease-expiration-duration-in-seconds: 90
    health-check-url: http://${spring.cloud.client.ip-address}:${server.port}/actuator/health
    status-page-url: http://${spring.cloud.client.ip-address}:${server.port}/actuator/info
    home-page-url: http://${spring.cloud.client.ip-address}:${server.port}/
```

### 🔧 Production Konfigürasyonu

```yaml
eureka:
  server:
    enable-self-preservation: false  # Development için
    eviction-interval-timer-in-ms: 10000
  client:
    service-url:
      defaultZone: http://eureka1:8761/eureka/,http://eureka2:8761/eureka/
    register-with-eureka: true
    fetch-registry: true
    eureka-service-url-poll-interval-seconds: 30
    eureka-server-read-timeout-seconds: 8
    eureka-server-connect-timeout-seconds: 5
```

---

## Troubleshooting

### 🚨 Yaygın Sorunlar ve Çözümleri

#### 1. Servis Eureka'ya Kayıt Olmuyor

**Problem:** Servis başlıyor ama Eureka Dashboard'da görünmüyor

**Çözümler:**
```yaml
# application.yml kontrol et
eureka:
  client:
    register-with-eureka: true  # true olmalı
    service-url:
      defaultZone: http://localhost:8761/eureka/  # Doğru URL
```

#### 2. Servis Bulunamıyor Hatası

**Problem:** `No instances available for service-name`

**Çözümler:**
- Eureka Server çalışıyor mu kontrol et
- Servis adı doğru mu kontrol et
- Network connectivity kontrol et

#### 3. Slow Service Registration

**Problem:** Servisler yavaş kayıt oluyor

**Çözüm:**
```yaml
eureka:
  server:
    wait-time-in-ms-when-sync-empty: 0
  client:
    registry-fetch-interval-seconds: 5
```

#### 4. Feign Client Timeout

**Problem:** Feign Client istekleri timeout oluyor

**Çözüm:**
```yaml
feign:
  client:
    config:
      default:
        connectTimeout: 5000
        readTimeout: 10000
```

### 📝 Log Kontrolü

**Eureka Server Logs:**
```bash
# Eureka Server başlatma logları
tail -f logs/eureka-server.log
```

**Mikroservis Logs:**
```bash
# Servis kayıt logları
tail -f logs/auth-service.log | grep -i eureka
```

---

## 🚀 Başlatma Sırası

### 1. Eureka Server
```bash
mvn spring-boot:run -pl eureka-server
# http://localhost:8761 - Dashboard'u kontrol et
```

### 2. Mikroservisler (Sıralı)
```bash
# Her servisi ayrı terminal'de başlat
mvn spring-boot:run -pl auth-service
mvn spring-boot:run -pl user-service
mvn spring-boot:run -pl product-service
mvn spring-boot:run -pl order-service
mvn spring-boot:run -pl payment-service
mvn spring-boot:run -pl notification-service
```

### 3. API Gateway
```bash
mvn spring-boot:run -pl api-gateway
# http://localhost:8080 - Gateway'i test et
```

### 4. Docker Compose (Alternatif)
```bash
docker-compose up -d
```

---

## 📚 Faydalı Komutlar

### Eureka Dashboard Kontrolü
```bash
# Eureka Server durumu
curl http://localhost:8761/eureka/apps

# Belirli servis bilgisi
curl http://localhost:8761/eureka/apps/auth-service
```

### Servis Health Check
```bash
# Tüm servislerin health durumu
curl http://localhost:8081/actuator/health
curl http://localhost:8082/actuator/health
curl http://localhost:8083/actuator/health
```

### Service Discovery Test
```bash
# API Gateway üzerinden servis çağrısı
curl http://localhost:8080/api/auth/login
curl http://localhost:8080/api/users/profiles
```

---

Bu dokümantasyon, projenizdeki service discovery yapısını tam olarak anlamanıza yardımcı olacaktır. Netflix Eureka sayesinde mikroservisleriniz dinamik olarak birbirlerini keşfedebilir ve yüksek erişilebilirlik sağlayabilirsiniz. 🎯
