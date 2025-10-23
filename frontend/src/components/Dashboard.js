import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Package, 
  CreditCard, 
  Bell, 
  User, 
  LogIn,
  BarChart3,
  Settings
} from 'lucide-react';

const Dashboard = () => {
  const features = [
    {
      title: 'Kimlik Doğrulama',
      description: 'Kullanıcı kayıt ve giriş işlemleri',
      icon: <LogIn size={32} />,
      link: '/auth',
      color: '#667eea'
    },
    {
      title: 'Ürün Yönetimi',
      description: 'Ürün ekleme, düzenleme ve listeleme',
      icon: <Package size={32} />,
      link: '/products',
      color: '#28a745'
    },
    {
      title: 'Sipariş Yönetimi',
      description: 'Sipariş oluşturma ve takip',
      icon: <ShoppingCart size={32} />,
      link: '/orders',
      color: '#ffc107'
    },
    {
      title: 'Ödeme İşlemleri',
      description: 'Ödeme işleme ve iade',
      icon: <CreditCard size={32} />,
      link: '/payments',
      color: '#dc3545'
    },
    {
      title: 'Bildirimler',
      description: 'SMS ve email bildirimleri',
      icon: <Bell size={32} />,
      link: '/notifications',
      color: '#17a2b8'
    },
    {
      title: 'Kullanıcı Profili',
      description: 'Profil bilgileri yönetimi',
      icon: <User size={32} />,
      link: '/profile',
      color: '#6f42c1'
    }
  ];

  return (
    <div>
      <div className="text-center mb-4">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'white' }}>
          🚀 Mikroservis E-Ticaret Sistemi
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)' }}>
          Modern mikroservis mimarisi ile geliştirilmiş e-ticaret platformu
        </p>
      </div>

      <div className="grid grid-3">
        {features.map((feature, index) => (
          <div key={index} className="card" style={{ 
            textAlign: 'center',
            transition: 'transform 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Link to={feature.link} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ 
                color: feature.color, 
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'center'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ marginBottom: '12px', color: '#333' }}>
                {feature.title}
              </h3>
              <p style={{ color: '#666', lineHeight: '1.5' }}>
                {feature.description}
              </p>
            </Link>
          </div>
        ))}
      </div>

      <div className="card mt-4">
        <h2 style={{ marginBottom: '16px', color: '#333' }}>
          📊 Sistem Durumu
        </h2>
        <div className="grid grid-2">
          <div>
            <h4 style={{ color: '#28a745', marginBottom: '8px' }}>
              ✅ Backend Servisleri
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li>• Auth Service (Port: 8081)</li>
              <li>• User Service (Port: 8082)</li>
              <li>• Product Service (Port: 8083)</li>
              <li>• Order Service (Port: 8084)</li>
              <li>• Payment Service (Port: 8085)</li>
              <li>• Notification Service (Port: 8086)</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '8px' }}>
              🔧 Infrastructure
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li>• Eureka Server (Port: 8761)</li>
              <li>• API Gateway (Port: 8080)</li>
              <li>• PostgreSQL Databases</li>
              <li>• MongoDB (Product Service)</li>
              <li>• Kafka Message Queue</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card mt-4">
        <h2 style={{ marginBottom: '16px', color: '#333' }}>
          🚀 Hızlı Başlangıç
        </h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/auth" className="btn">
            Giriş Yap / Kayıt Ol
          </Link>
          <Link to="/products" className="btn btn-secondary">
            Ürünleri Görüntüle
          </Link>
          <Link to="/orders" className="btn btn-success">
            Sipariş Oluştur
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
