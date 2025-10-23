import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Bell, Plus, Send, MessageSquare } from 'lucide-react';
import api from '../services/api';

const NotificationForm = ({ token }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    type: 'SMS',
    title: '',
    message: '',
    phoneNumber: '',
    email: ''
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/notifications');
      setNotifications(response.data);
    } catch (error) {
      toast.error('Bildirimler yüklenirken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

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
      const notificationData = {
        ...formData,
        userId: parseInt(formData.userId)
      };

      await api.post('/api/notifications', notificationData);
      toast.success('Bildirim gönderildi!');
      setShowForm(false);
      setFormData({
        userId: '',
        type: 'SMS',
        title: '',
        message: '',
        phoneNumber: '',
        email: ''
      });
      fetchNotifications();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Bildirim gönderilemedi!');
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'SMS': return '#17a2b8';
      case 'EMAIL': return '#28a745';
      case 'PUSH': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case 'SMS': return 'SMS';
      case 'EMAIL': return 'E-posta';
      case 'PUSH': return 'Push Bildirim';
      default: return type;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return '#ffc107';
      case 'SENT': return '#28a745';
      case 'FAILED': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'PENDING': return 'Beklemede';
      case 'SENT': return 'Gönderildi';
      case 'FAILED': return 'Başarısız';
      default: return status;
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>
            <Bell size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Bildirim Yönetimi
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn"
          >
            <Plus size={16} style={{ marginRight: '8px' }} />
            Yeni Bildirim
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Yeni Bildirim Gönder</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Kullanıcı ID</label>
                <input
                  type="number"
                  name="userId"
                  className="form-input"
                  value={formData.userId}
                  onChange={handleChange}
                  required
                  placeholder="Kullanıcı ID"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bildirim Türü</label>
                <select
                  name="type"
                  className="form-input"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="SMS">SMS</option>
                  <option value="EMAIL">E-posta</option>
                  <option value="PUSH">Push Bildirim</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Başlık</label>
              <input
                type="text"
                name="title"
                className="form-input"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Bildirim başlığı"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mesaj</label>
              <textarea
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Bildirim mesajı"
                rows="4"
              />
            </div>

            {formData.type === 'SMS' && (
              <div className="form-group">
                <label className="form-label">Telefon Numarası</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="form-input"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  placeholder="+90 5XX XXX XX XX"
                />
              </div>
            )}

            {formData.type === 'EMAIL' && (
              <div className="form-group">
                <label className="form-label">E-posta Adresi</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="ornek@email.com"
                />
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Gönderiliyor...' : (
                  <>
                    <Send size={16} style={{ marginRight: '8px' }} />
                    Gönder
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn btn-secondary"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: '20px', color: '#333' }}>
          Bildirimler ({notifications.length})
        </h3>

        {loading ? (
          <div className="loading">Bildirimler yükleniyor...</div>
        ) : (
          <div className="grid grid-2">
            {notifications.map((notification) => (
              <div key={notification.id} className="card" style={{ margin: '8px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ color: '#333', marginBottom: '4px' }}>
                      {notification.title}
                    </h4>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                      Kullanıcı ID: {notification.userId}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '4px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: 'white',
                      backgroundColor: getTypeColor(notification.type)
                    }}>
                      {getTypeText(notification.type)}
                    </span>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: 'white',
                      backgroundColor: getStatusColor(notification.status)
                    }}>
                      {getStatusText(notification.status)}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                    <MessageSquare size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                    {notification.message}
                  </p>
                  
                  {notification.phoneNumber && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>Telefon:</strong> {notification.phoneNumber}
                    </p>
                  )}
                  
                  {notification.email && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>E-posta:</strong> {notification.email}
                    </p>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>Tarih:</span>
                    <span style={{ fontSize: '14px' }}>
                      {new Date(notification.createdAt).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Bell size={14} style={{ marginRight: '4px' }} />
                    Detay
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationForm;
