import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { User, Lock, Mail, UserPlus, LogIn } from 'lucide-react';
import api from '../services/api';

const AuthForm = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Login
        const response = await api.post('/api/auth/auth/login', {
          usernameOrEmail: formData.username,
          password: formData.password
        });
        
        toast.success('Giriş başarılı!');
        onLogin(response.data, response.data.token);
      } else {
        // Register
        const response = await api.post('/api/auth/auth/register', formData);
        
        toast.success('Kayıt başarılı! Giriş yapılıyor...');
        onLogin(response.data, response.data.token);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Bir hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '500px', margin: '40px auto' }}>
      <div className="text-center mb-4">
        <h2 style={{ marginBottom: '8px', color: '#333' }}>
          {isLogin ? '🔐 Giriş Yap' : '📝 Kayıt Ol'}
        </h2>
        <p style={{ color: '#666' }}>
          {isLogin ? 'Hesabınıza giriş yapın' : 'Yeni hesap oluşturun'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <div className="form-group">
              <label className="form-label">
                <User size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Ad
              </label>
              <input
                type="text"
                name="firstName"
                className="form-input"
                value={formData.firstName}
                onChange={handleChange}
                required={!isLogin}
                placeholder="Adınız"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <User size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Soyad
              </label>
              <input
                type="text"
                name="lastName"
                className="form-input"
                value={formData.lastName}
                onChange={handleChange}
                required={!isLogin}
                placeholder="Soyadınız"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Mail size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                E-posta
              </label>
              <input
                type="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required={!isLogin}
                placeholder="ornek@email.com"
              />
            </div>
          </>
        )}

        <div className="form-group">
          <label className="form-label">
            <User size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            {isLogin ? 'Kullanıcı Adı veya E-posta' : 'Kullanıcı Adı'}
          </label>
          <input
            type="text"
            name="username"
            className="form-input"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder={isLogin ? 'Kullanıcı adı veya e-posta' : 'Kullanıcı adı'}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Lock size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Şifre
          </label>
          <input
            type="password"
            name="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Şifreniz"
          />
        </div>

        <button
          type="submit"
          className="btn"
          disabled={loading}
          style={{ width: '100%', marginTop: '16px' }}
        >
          {loading ? (
            'İşleniyor...'
          ) : (
            <>
              {isLogin ? (
                <>
                  <LogIn size={16} style={{ marginRight: '8px' }} />
                  Giriş Yap
                </>
              ) : (
                <>
                  <UserPlus size={16} style={{ marginRight: '8px' }} />
                  Kayıt Ol
                </>
              )}
            </>
          )}
        </button>
      </form>

      <div className="text-center mt-4">
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          style={{
            background: 'none',
            border: 'none',
            color: '#667eea',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          {isLogin ? 'Hesabınız yok mu? Kayıt olun' : 'Zaten hesabınız var mı? Giriş yapın'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;
