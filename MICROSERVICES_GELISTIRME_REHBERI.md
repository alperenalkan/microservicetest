# 🚀 Microservices Geliştirme Rehberi

Bu rehber, Spring Boot ve Spring Cloud teknolojileri kullanarak microservices mimarisi geliştirme sürecini adım adım açıklar. Bu projeye özel örnekler ve yapılar içerir.

## 📋 İçindekiler

1. [Proje Yapısı ve Planlama](#proje-yapısı-ve-planlama)
2. [Geliştirme Sırası](#geliştirme-sırası)
3. [Class Oluşturma Sırası](#class-oluşturma-sırası)
4. [Infrastructure Servisleri](#infrastructure-servisleri)
5. [Business Servisleri](#business-servisleri)
6. [Ortak Kütüphane (Common Library)](#ortak-kütüphane)
7. [Docker ve Containerization](#docker-ve-containerization)
8. [Test ve Deployment](#test-ve-deployment)

---

## 🏗️ Proje Yapısı ve Planlama

### Ana Proje Yapısı
```
microservices-project/
│
├── pom.xml                    # Ana Maven POM dosyası
├── docker-compose.yml         # Tüm servisleri ayağa kaldırmak için
├── start-services.sh          # Servisleri başlatma scripti
│
├── eureka-server/             # Service Discovery
├── common-lib/                # Ortak kütüphane
├── api-gateway/               # API Gateway
│
├── auth-service/              # Kimlik doğrulama
├── user-service/              # Kullanıcı yönetimi
├── product-service/           # Ürün yönetimi
├── order-service/             # Sipariş yönetimi
├── payment-service/           # Ödeme işlemleri
└── notification-service/      # Bildirim sistemi
```

### Her Servis İçin Standart Yapı
```
service-name/
│
├── pom.xml                    # Servis POM dosyası
├── Dockerfile                 # Docker image tanımı
│
└── src/main/
    ├── java/com/tpe/service/
    │   ├── ServiceApplication.java      # Ana uygulama sınıfı
    │   ├── config/                     # Konfigürasyon sınıfları
    │   ├── entity/                     # Veritabanı entity'leri
    │   ├── repository/                 # Veri erişim katmanı
    │   ├── dto/                        # Data Transfer Objects
    │   ├── service/                    # İş mantığı katmanı
    │   ├── controller/                 # REST API katmanı
    │   └── exception/                  # Özel exception'lar
    │
    └── resources/
        └── application.yml             # Uygulama konfigürasyonu
```

---

## 🎯 Geliştirme Sırası

### 1. Aşama: Infrastructure Servisleri
Bu aşamada temel altyapı servislerini oluşturuyoruz:

1. **Common Library** - Ortak kütüphane
2. **Eureka Server** - Service Discovery
3. **API Gateway** - Ana giriş noktası

### 2. Aşama: Core Business Servisleri
Temel iş mantığı servislerini oluşturuyoruz:

4. **Auth Service** - Kimlik doğrulama
5. **User Service** - Kullanıcı yönetimi
6. **Product Service** - Ürün yönetimi

### 3. Aşama: Transaction Servisleri
İş akışı servislerini oluşturuyoruz:

7. **Order Service** - Sipariş yönetimi
8. **Payment Service** - Ödeme işlemleri
9. **Notification Service** - Bildirim sistemi

### 4. Aşama: Integration ve Testing
Son aşamada entegrasyon ve testleri yapıyoruz:

10. **Docker Configuration**
11. **Integration Testing**
12. **Documentation**

---

## 📝 Class Oluşturma Sırası

Her servis için aşağıdaki sırayla class'ları oluşturun:

### 1. Entity Sınıfları (Önce)
```java
// Örnek: Product Entity (MongoDB için)
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String brand;
    private String sku;
    private Boolean active;
    private List<String> images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Constructors, getters, setters
}
```

### 2. Repository Sınıfları
```java
// Örnek: Product Repository (MongoDB için)
@Repository
public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByCategory(String category);
    List<Product> findByBrand(String brand);
    Optional<Product> findBySku(String sku);
    List<Product> findByNameContainingIgnoreCase(String name);
}
```

### 3. DTO Sınıfları
```java
// Örnek: Product Request DTO
public class ProductRequest {
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String brand;
    private String sku;
    private Boolean active;
    private List<String> images;
    
    // Getters, setters, validations
}
```

### 4. Service Sınıfları
```java
// Örnek: Product Service
@Service
public class ProductService {
    private final ProductRepository productRepository;
    
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }
    
    public Product createProduct(ProductRequest request) {
        // Business logic
    }
    
    public Product updateProduct(String id, ProductRequest request) {
        // Business logic
    }
    
    // Diğer business metodları...
}
```

### 5. Controller Sınıfları (Son)
```java
// Örnek: Product Controller
@RestController
@RequestMapping("/products")
public class ProductController {
    private final ProductService productService;
    
    public ProductController(ProductService productService) {
        this.productService = productService;
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Product>> createProduct(
            @Valid @RequestBody ProductRequest request) {
        Product product = productService.createProduct(request);
        return ResponseEntity.ok(ApiResponse.success("Product created successfully", product));
    }
    
    // Diğer REST endpoint'leri...
}
```

---

## 🔧 Infrastructure Servisleri

### 1. Common Library Oluşturma

**Öncelik:** En yüksek - Tüm servisler bu kütüphaneyi kullanır

**Oluşturulacak Sınıflar:**
```java
// common-lib/src/main/java/com/tpe/common/dto/ApiResponse.java
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private String errorCode;
    
    // Static factory methods
    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<>(true, null, data, null);
    }
    
    public static <T> ApiResponse<T> success(String message, T data) {
        return new ApiResponse<>(true, message, data, null);
    }
}

// common-lib/src/main/java/com/tpe/common/exception/MicroserviceException.java
public class MicroserviceException extends RuntimeException {
    private final String errorCode;
    
    public MicroserviceException(String message) {
        super(message);
        this.errorCode = null;
    }
    
    public MicroserviceException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
    }
}
```

**POM.xml (Common Library):**
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

### 2. Eureka Server Oluşturma

**Öncelik:** Yüksek - Service Discovery için gerekli

**Oluşturulacak Sınıflar:**
```java
// eureka-server/src/main/java/com/tpe/eureka/EurekaServerApplication.java
@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}
```

**POM.xml (Eureka Server):**
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-server</artifactId>
</dependency>
```

**application.yml (Eureka Server):**
```yaml
server:
  port: 8761

eureka:
  instance:
    hostname: localhost
  client:
    register-with-eureka: false
    fetch-registry: false
    service-url:
      defaultZone: http://${eureka.instance.hostname}:${server.port}/eureka/
```

### 3. API Gateway Oluşturma

**Öncelik:** Orta - Diğer servisler hazır olduktan sonra

**Oluşturulacak Sınıflar:**
```java
// api-gateway/src/main/java/com/tpe/gateway/ApiGatewayApplication.java
@SpringBootApplication
@EnableEurekaClient
public class ApiGatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}
```

**POM.xml (API Gateway):**
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-gateway</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>
```

**application.yml (API Gateway):**
```yaml
server:
  port: 8080

spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      routes:
        - id: auth-service
          uri: lb://auth-service
          predicates:
            - Path=/api/auth/**
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/users/**
        - id: product-service
          uri: lb://product-service
          predicates:
            - Path=/api/products/**
        - id: order-service
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
        - id: payment-service
          uri: lb://payment-service
          predicates:
            - Path=/api/payments/**
        - id: notification-service
          uri: lb://notification-service
          predicates:
            - Path=/api/notifications/**

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
```

---

## 🏢 Business Servisleri

### 1. Auth Service

**Öncelik:** Yüksek - Diğer servisler için authentication gerekli

**Veritabanı:** PostgreSQL

**Oluşturulacak Sınıflar (Sırasıyla):**

#### a) Entity
```java
// auth-service/src/main/java/com/tpe/auth/entity/User.java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(nullable = false)
    private String firstName;
    
    @Column(nullable = false)
    private String lastName;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role = Role.USER;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public enum Role {
        USER, ADMIN
    }
}
```

#### b) Repository
```java
// auth-service/src/main/java/com/tpe/auth/repository/UserRepository.java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByUsernameOrEmail(String username, String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
```

#### c) DTOs
```java
// auth-service/src/main/java/com/tpe/auth/dto/RegisterRequest.java
public class RegisterRequest {
    @NotBlank
    private String username;
    
    @NotBlank
    @Email
    private String email;
    
    @NotBlank
    @Size(min = 6)
    private String password;
    
    @NotBlank
    private String firstName;
    
    @NotBlank
    private String lastName;
}

// auth-service/src/main/java/com/tpe/auth/dto/LoginRequest.java
public class LoginRequest {
    @NotBlank
    private String usernameOrEmail;
    
    @NotBlank
    private String password;
}

// auth-service/src/main/java/com/tpe/auth/dto/AuthResponse.java
public class AuthResponse {
    private String token;
    private String username;
    private String email;
    private User.Role role;
}
```

#### d) Service
```java
// auth-service/src/main/java/com/tpe/auth/service/AuthService.java
@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    
    public AuthResponse register(RegisterRequest request) {
        // Validation
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new MicroserviceException("Username already exists");
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new MicroserviceException("Email already exists");
        }
        
        // Create user
        User user = new User(
            request.getUsername(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword()),
            request.getFirstName(),
            request.getLastName(),
            User.Role.USER
        );
        
        user = userRepository.save(user);
        
        // Generate token
        String token = jwtTokenProvider.generateToken(user);
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getRole());
    }
    
    public AuthResponse login(LoginRequest request) {
        // Find user
        User user = userRepository.findByUsernameOrEmail(
            request.getUsernameOrEmail(), 
            request.getUsernameOrEmail()
        ).orElseThrow(() -> new MicroserviceException("Invalid credentials"));
        
        // Validate password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new MicroserviceException("Invalid credentials");
        }
        
        // Generate token
        String token = jwtTokenProvider.generateToken(user);
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getRole());
    }
}
```

#### e) Controller
```java
// auth-service/src/main/java/com/tpe/auth/controller/AuthController.java
@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;
    
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(ApiResponse.success("User registered successfully", response));
    }
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
}
```

### 2. User Service

**Öncelik:** Orta - Auth service'den sonra

**Veritabanı:** PostgreSQL

**Oluşturulacak Sınıflar:**

#### a) Entity
```java
// user-service/src/main/java/com/tpe/user/entity/UserProfile.java
@Entity
@Table(name = "user_profiles")
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long userId;
    
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String address;
    private String city;
    private String country;
    private String postalCode;
    private LocalDate dateOfBirth;
    private String profilePicture;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

#### b) Repository
```java
// user-service/src/main/java/com/tpe/user/repository/UserProfileRepository.java
@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByUserId(Long userId);
    List<UserProfile> findByCity(String city);
    List<UserProfile> findByCountry(String country);
}
```

### 3. Product Service

**Öncelik:** Orta - Core business logic

**Veritabanı:** MongoDB

**Oluşturulacak Sınıflar:**

#### a) Entity (MongoDB Document)
```java
// product-service/src/main/java/com/tpe/product/entity/Product.java
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String brand;
    private String sku;
    private Boolean active;
    private List<String> images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

#### b) Repository (MongoDB Repository)
```java
// product-service/src/main/java/com/tpe/product/repository/ProductRepository.java
@Repository
public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByCategory(String category);
    List<Product> findByBrand(String brand);
    List<Product> findByActive(boolean active);
    Optional<Product> findBySku(String sku);
    List<Product> findByNameContainingIgnoreCase(String name);
}
```

### 4. Order Service

**Öncelik:** Düşük - Diğer servisler hazır olduktan sonra

**Veritabanı:** PostgreSQL
**Message Queue:** Kafka

**Özel Özellikler:**
- Kafka event publishing
- Inter-service communication
- Complex business logic

### 5. Payment Service

**Öncelik:** Düşük - Order service'den sonra

**Veritabanı:** PostgreSQL
**External API:** Stripe

**Özel Özellikler:**
- Stripe integration
- Payment processing
- Refund handling

### 6. Notification Service

**Öncelik:** En düşük - Son aşamada

**Veritabanı:** PostgreSQL
**Message Queue:** Kafka
**External Services:** Email, SMS

**Özel Özellikler:**
- Kafka event consuming
- Email/SMS notifications
- Event-driven architecture

---

## 🐳 Docker ve Containerization

### Dockerfile Örneği (Her Servis İçin)
```dockerfile
# Her servis için standart Dockerfile
FROM openjdk:17-jdk-slim

VOLUME /tmp

COPY target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app.jar"]
```

### Docker Compose Yapılandırması
```yaml
# docker-compose.yml
version: '3.8'

services:
  # Infrastructure
  eureka-server:
    build: ./eureka-server
    ports:
      - "8761:8761"
    networks:
      - microservices-network

  # Databases
  postgres-auth:
    image: postgres:15
    environment:
      POSTGRES_DB: authdb
      POSTGRES_USER: techpront
      POSTGRES_PASSWORD: 125322
    ports:
      - "5437:5432"
    volumes:
      - postgres_auth_data:/var/lib/postgresql/data
    networks:
      - microservices-network

  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    networks:
      - microservices-network

  # Message Queue
  kafka:
    image: confluentinc/cp-kafka:7.4.0
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
    networks:
      - microservices-network

  # Business Services
  auth-service:
    build: ./auth-service
    ports:
      - "8081:8081"
    depends_on:
      - eureka-server
      - postgres-auth
    environment:
      - EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE=http://eureka-server:8761/eureka/
      - SPRING_DATASOURCE_URL=jdbc:postgresql://postgres-auth:5432/authdb
    networks:
      - microservices-network

networks:
  microservices-network:
    driver: bridge

volumes:
  postgres_auth_data:
  mongodb_data:
```

---

## 🧪 Test ve Deployment

### 1. Unit Testing
Her servis için unit testler yazın:

```java
// ProductServiceTest.java
@ExtendWith(MockitoExtension.class)
class ProductServiceTest {
    @Mock
    private ProductRepository productRepository;
    
    @InjectMocks
    private ProductService productService;
    
    @Test
    void shouldCreateProductSuccessfully() {
        // Given
        ProductRequest request = new ProductRequest();
        request.setName("Test Product");
        // ... set other fields
        
        // When
        Product result = productService.createProduct(request);
        
        // Then
        assertThat(result.getName()).isEqualTo("Test Product");
        verify(productRepository).save(any(Product.class));
    }
}
```

### 2. Integration Testing
```java
// ProductControllerIntegrationTest.java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestPropertySource(locations = "classpath:application-test.properties")
class ProductControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Test
    void shouldCreateProduct() {
        // Test implementation
    }
}
```

### 3. Deployment Checklist

- [ ] Tüm servisler Docker container'larında çalışıyor
- [ ] Database bağlantıları test edildi
- [ ] Service discovery (Eureka) çalışıyor
- [ ] API Gateway routing doğru
- [ ] JWT authentication çalışıyor
- [ ] Message queue (Kafka) çalışıyor
- [ ] External API entegrasyonları test edildi
- [ ] Health check endpoint'leri aktif
- [ ] Logging yapılandırıldı
- [ ] Environment variables set edildi

---

## 📚 Best Practices

### 1. Code Organization
- Her servis kendi domain'inde sorumlu
- Common library'yi dikkatli kullan
- Interface segregation principle
- Dependency injection

### 2. Database Design
- Her servis kendi database'ine sahip
- Database per service pattern
- Saga pattern for distributed transactions
- Event sourcing where appropriate

### 3. API Design
- RESTful API design
- Consistent response format (ApiResponse)
- Proper HTTP status codes
- Input validation

### 4. Error Handling
- Centralized exception handling
- Meaningful error messages
- Error codes for client handling
- Logging and monitoring

### 5. Security
- JWT-based authentication
- Password hashing (BCrypt)
- Input validation
- CORS configuration

---

## 🔍 Troubleshooting

### Yaygın Sorunlar ve Çözümleri

#### 1. Service Discovery Sorunları
```bash
# Eureka server'ın çalıştığını kontrol et
curl http://localhost:8761

# Servislerin kayıtlı olduğunu kontrol et
curl http://localhost:8761/eureka/apps
```

#### 2. Database Bağlantı Sorunları
```bash
# PostgreSQL bağlantısını test et
docker exec -it postgres-auth psql -U techpront -d authdb

# MongoDB bağlantısını test et
docker exec -it mongodb mongo productdb
```

#### 3. Port Çakışmaları
```bash
# Port kullanımını kontrol et
lsof -i :8080
netstat -tulpn | grep :8080
```

#### 4. JWT Token Sorunları
- Token'ın geçerliliğini kontrol et
- Authorization header formatını kontrol et: `Bearer TOKEN`
- Token'ın süresi dolmuş olabilir

---

## 📖 Örnek Test Senaryosu

### Tam Sistem Testi
```bash
# 1. Eureka Server'ı başlat
mvn spring-boot:run -pl eureka-server

# 2. Auth Service'i başlat
mvn spring-boot:run -pl auth-service

# 3. User kaydı yap
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'

# 4. Login yap ve token al
TOKEN=$(curl -s -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "testuser",
    "password": "password123"
  }' | jq -r '.data.token')

# 5. Token'ı kullanarak diğer servisleri test et
curl -X GET http://localhost:8080/api/users/1/profile \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🔗 @EnableFeignClients ve Inter-Service Communication

### 📍 **Neden Kullanılır?**

`@EnableFeignClients` anotasyonu, **microservices arası iletişim** için kullanılır. Bu teknoloji sayesinde servisler birbirlerini REST API çağrıları ile kolayca çağırabilir.

### 🎯 **Projenizdeki Kullanım Senaryosu:**

**Order Service**, sipariş oluştururken ürün bilgilerini **Product Service**'ten alması gerekiyor:

```java
// Order Service'te Feign Client
@FeignClient(name = "product-service")
public interface ProductServiceClient {
    @GetMapping("/products/{id}")
    OrderService.ProductDto getProduct(@PathVariable String id);
}

// OrderService.java'da kullanım
@Service
public class OrderService {
    private final ProductServiceClient productServiceClient;
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        for (OrderRequest.OrderItemRequest itemRequest : request.getOrderItems()) {
            // Product Service'ten ürün bilgilerini al
            ProductDto product = productServiceClient.getProduct(itemRequest.getProductId());
            
            OrderItem orderItem = new OrderItem(
                itemRequest.getProductId(),
                product.getName(),
                itemRequest.getQuantity(),
                product.getPrice()
            );
            // ... sipariş işlemleri
        }
    }
}
```

### 🔧 **Konfigürasyon:**

#### 1. **POM.xml Dependency:**
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-openfeign</artifactId>
</dependency>
```

#### 2. **Ana Uygulama Sınıfında:**
```java
@SpringBootApplication
@EnableEurekaClient
@EnableFeignClients  // ← Bu anotasyon Feign Client'ları aktif eder
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}
```

#### 3. **Konfigürasyon Sınıfında:**
```java
@Configuration
@EnableFeignClients
public class FeignConfig {
}
```

#### 4. **application.yml Konfigürasyonu:**
```yaml
feign:
  client:
    config:
      default:
        connectTimeout: 5000  # 5 saniye bağlantı timeout'u
        readTimeout: 5000     # 5 saniye okuma timeout'u
```

### 🔄 **Çalışma Prensibi:**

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

### 🎯 **Avantajları:**

#### 1. **Basitlik:**
```java
// Feign ile (Kolay)
ProductDto product = productServiceClient.getProduct(id);

// RestTemplate ile (Zor)
List<ServiceInstance> instances = discoveryClient.getInstances("product-service");
ServiceInstance instance = instances.get(0);
String url = "http://" + instance.getHost() + ":" + instance.getPort() + "/products/" + id;
// HTTP isteği manuel olarak gönder...
```

#### 2. **Otomatik Service Discovery:**
- Eureka ile entegre çalışır
- Servis adreslerini otomatik bulur
- Load balancing yapar

#### 3. **Type Safety:**
- Interface tabanlı
- Compile-time kontrol
- IDE desteği

#### 4. **Declarative:**
- Annotation tabanlı
- Minimal kod
- Konfigürasyon odaklı

### 📝 **Diğer Kullanım Örnekleri:**

#### **User Service'ten Auth Service Çağırma:**
```java
@FeignClient(name = "auth-service")
public interface AuthServiceClient {
    @PostMapping("/auth/validate")
    ResponseEntity<String> validateToken(@RequestHeader("Authorization") String token);
}
```

#### **Payment Service'ten Order Service Çağırma:**
```java
@FeignClient(name = "order-service")
public interface OrderServiceClient {
    @GetMapping("/orders/{id}")
    OrderDto getOrder(@PathVariable Long id);
    
    @PutMapping("/orders/{id}/status")
    ResponseEntity<String> updateOrderStatus(@PathVariable Long id, @RequestBody OrderStatusRequest request);
}
```

### ⚠️ **Dikkat Edilmesi Gerekenler:**

#### 1. **Circuit Breaker (Hata Toleransı):**
```java
@FeignClient(name = "product-service", fallback = ProductServiceFallback.class)
public interface ProductServiceClient {
    @GetMapping("/products/{id}")
    ProductDto getProduct(@PathVariable String id);
}

// Fallback sınıfı
@Component
public class ProductServiceFallback implements ProductServiceClient {
    @Override
    public ProductDto getProduct(String id) {
        // Servis çalışmıyorsa varsayılan değer döndür
        return new ProductDto();
    }
}
```

#### 2. **Timeout Konfigürasyonu:**
```yaml
feign:
  client:
    config:
      default:
        connectTimeout: 5000
        readTimeout: 10000
      product-service:  # Belirli bir servis için özel timeout
        connectTimeout: 3000
        readTimeout: 8000
```

#### 3. **Error Handling:**
```java
@FeignClient(name = "product-service")
public interface ProductServiceClient {
    @GetMapping("/products/{id}")
    ResponseEntity<ProductDto> getProduct(@PathVariable String id);
}

// Service'te error handling
try {
    ResponseEntity<ProductDto> response = productServiceClient.getProduct(id);
    if (response.getStatusCode().is2xxSuccessful()) {
        return response.getBody();
    } else {
        throw new MicroserviceException("Product service returned error");
    }
} catch (FeignException e) {
    throw new MicroserviceException("Failed to get product: " + e.getMessage());
}
```

### 📊 **Feign vs Diğer Yöntemler:**

| Özellik | Feign Client | RestTemplate | WebClient |
|---------|--------------|--------------|-----------|
| **Basitlik** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| **Type Safety** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| **Service Discovery** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| **Load Balancing** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| **Reactive** | ❌ | ❌ | ⭐⭐⭐⭐⭐ |
| **Learning Curve** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ |

### 🚀 **Best Practices:**

#### 1. **Interface'i Ayrı Pakette Tutun:**
```
order-service/
├── service/
│   ├── OrderService.java
│   └── client/
│       └── ProductServiceClient.java  ← Feign Client'ı ayrı pakette
```

#### 2. **DTO'ları Ortak Kütüphanede Tanımlayın:**
```java
// common-lib'de
public class ProductDto {
    private String id;
    private String name;
    private BigDecimal price;
    // getters, setters
}
```

#### 3. **Retry Mekanizması:**
```yaml
feign:
  client:
    config:
      default:
        connectTimeout: 5000
        readTimeout: 5000
  retryer:
    maxAttempts: 3
    period: 1000
    maxPeriod: 2000
```

#### 4. **Logging:**
```yaml
logging:
  level:
    com.tpe.order.service.ProductServiceClient: DEBUG
```

---

## 🎯 Sonuç

Bu rehber, microservices mimarisi geliştirme sürecini sistematik bir şekilde ele alır. Projenizdeki mevcut yapıya uygun olarak:

1. **Common Library** ile başlayın
2. **Infrastructure servisleri** (Eureka, API Gateway) oluşturun
3. **Core business servisleri** (Auth, User, Product) geliştirin
4. **Transaction servisleri** (Order, Payment, Notification) ekleyin
5. **Docker** ile containerize edin
6. **Test** ve **deployment** yapın

Her aşamada önce entity'leri, sonra repository'leri, ardından service'leri ve en son controller'ları oluşturun. Bu sıralama, dependency'leri doğru yönetmenizi sağlar.

**Başarılı microservices geliştirme için:**
- Her servisi bağımsız olarak geliştirebilir hale getirin
- Ortak kütüphaneyi dikkatli kullanın
- Service discovery'yi doğru yapılandırın
- Database per service pattern'ini uygulayın
- Event-driven architecture kullanın
- Comprehensive testing yapın

Bu rehberi takip ederek, scalable, maintainable ve robust bir microservices sistemi geliştirebilirsiniz.
