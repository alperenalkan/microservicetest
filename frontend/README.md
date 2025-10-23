# 🚀 Mikroservis E-Ticaret Frontend

Modern React tabanlı frontend uygulaması. Mikroservis backend API'leri ile entegre çalışır.

## 🎯 Özellikler

### 🔐 Kimlik Doğrulama
- Kullanıcı kayıt ve giriş
- JWT token yönetimi
- Otomatik token yenileme

### 🛍️ E-Ticaret Modülleri
- **Ürün Yönetimi**: Ürün ekleme, düzenleme, listeleme
- **Sipariş Yönetimi**: Sipariş oluşturma ve takip
- **Ödeme İşlemleri**: Ödeme işleme ve iade
- **Bildirimler**: SMS ve email bildirimleri
- **Kullanıcı Profilleri**: Profil bilgileri yönetimi

### 🎨 Modern UI/UX
- Responsive tasarım
- Modern gradient renkler
- Lucide React ikonları
- Toast bildirimleri
- Loading states

## 🚀 Kurulum

### Gereksinimler
- Node.js 16+
- npm veya yarn
- Backend servisleri çalışır durumda

### Adımlar

1. **Bağımlılıkları yükle:**
```bash
cd frontend
npm install
```

2. **Environment değişkenlerini ayarla:**
```bash
# .env dosyası oluştur
echo "REACT_APP_API_URL=http://localhost:8080" > .env
```

3. **Uygulamayı başlat:**
```bash
npm start
```

4. **Tarayıcıda aç:**
```
http://localhost:3000
```

## 📁 Proje Yapısı

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # Navigasyon
│   │   ├── Dashboard.js       # Ana sayfa
│   │   ├── AuthForm.js        # Giriş/Kayıt
│   │   ├── ProductForm.js     # Ürün yönetimi
│   │   ├── OrderForm.js       # Sipariş yönetimi
│   │   ├── PaymentForm.js     # Ödeme işlemleri
│   │   ├── NotificationForm.js # Bildirim yönetimi
│   │   └── UserProfileForm.js # Profil yönetimi
│   ├── services/
│   │   └── api.js             # API client
│   ├── App.js                 # Ana uygulama
│   ├── index.js               # Entry point
│   └── index.css              # Global stiller
├── package.json
└── README.md
```

## 🔧 API Entegrasyonu

### Backend Servisleri
- **Auth Service**: `http://localhost:8081`
- **User Service**: `http://localhost:8082`
- **Product Service**: `http://localhost:8083`
- **Order Service**: `http://localhost:8084`
- **Payment Service**: `http://localhost:8085`
- **Notification Service**: `http://localhost:8086`
- **API Gateway**: `http://localhost:8080`

### API Endpoints

#### Auth Endpoints
- `POST /api/auth/auth/register` - Kullanıcı kayıt
- `POST /api/auth/auth/login` - Kullanıcı giriş

#### Product Endpoints
- `GET /api/products` - Ürün listesi
- `POST /api/products` - Ürün ekleme
- `PUT /api/products/:id` - Ürün güncelleme
- `DELETE /api/products/:id` - Ürün silme

#### Order Endpoints
- `GET /api/orders` - Sipariş listesi
- `POST /api/orders` - Sipariş oluşturma
- `GET /api/orders/:id` - Sipariş detayı

#### Payment Endpoints
- `GET /api/payments` - Ödeme listesi
- `POST /api/payments` - Ödeme işleme
- `POST /api/payments/:id/refund` - Ödeme iadesi

#### Notification Endpoints
- `GET /api/notifications` - Bildirim listesi
- `POST /api/notifications` - Bildirim gönderme

#### User Profile Endpoints
- `GET /api/users/profiles` - Profil listesi
- `POST /api/users/profiles` - Profil oluşturma
- `PUT /api/users/:id/profile` - Profil güncelleme

## 🎨 Kullanıcı Arayüzü

### Ana Sayfa (Dashboard)
- Sistem durumu
- Hızlı erişim kartları
- Servis bilgileri

### Kimlik Doğrulama
- Giriş/Kayıt formu
- JWT token yönetimi
- Otomatik yönlendirme

### Ürün Yönetimi
- Ürün listesi ve arama
- Ürün ekleme/düzenleme formu
- Kategori ve marka yönetimi
- Stok takibi

### Sipariş Yönetimi
- Sipariş oluşturma
- Ürün seçimi
- Sipariş durumu takibi
- Sipariş geçmişi

### Ödeme İşlemleri
- Ödeme formu
- Kart bilgileri
- Ödeme geçmişi
- İade işlemleri

### Bildirim Yönetimi
- SMS/E-mail bildirimleri
- Bildirim geçmişi
- Gönderim durumu

### Kullanıcı Profilleri
- Profil bilgileri
- Kişisel bilgiler
- Adres yönetimi

## 🔒 Güvenlik

### JWT Token Yönetimi
- Otomatik token ekleme
- Token süresi kontrolü
- Otomatik logout

### API Güvenliği
- CORS yapılandırması
- Request timeout
- Error handling

## 📱 Responsive Tasarım

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Grid System
- **2 Column**: Tablet ve üzeri
- **3 Column**: Desktop
- **1 Column**: Mobile

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
```bash
REACT_APP_API_URL=https://your-api-gateway.com
```

### Docker (Opsiyonel)
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🛠️ Geliştirme

### Scripts
```bash
npm start          # Development server
npm run build      # Production build
npm test           # Test çalıştır
npm run eject      # Eject (dikkatli kullanın)
```

### Code Style
- ES6+ JavaScript
- Functional Components
- Hooks kullanımı
- Modern CSS

## 📊 Monitoring

### Health Checks
- API bağlantı kontrolü
- Token geçerlilik kontrolü
- Error handling

### Logging
- Console logging
- Error tracking
- Performance monitoring

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun
3. Commit yapın
4. Push yapın
5. Pull Request oluşturun

## 📄 Lisans

MIT License

## 🆘 Destek

Herhangi bir sorun için:
1. GitHub Issues
2. Documentation
3. Community Forum

---

**Not**: Bu frontend, mikroservis backend'i ile birlikte çalışacak şekilde tasarlanmıştır. Backend servislerinin çalışır durumda olduğundan emin olun.
