import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { CreditCard, Plus, Eye, DollarSign } from 'lucide-react';
import api from '../services/api';

const PaymentForm = ({ token }) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    orderId: '',
    amount: '',
    paymentMethod: 'CREDIT_CARD',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: ''
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/payments');
      setPayments(response.data);
    } catch (error) {
      toast.error('Ödemeler yüklenirken hata oluştu!');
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
      const paymentData = {
        ...formData,
        amount: parseFloat(formData.amount)
      };

      await api.post('/api/payments', paymentData);
      toast.success('Ödeme işlemi başarılı!');
      setShowForm(false);
      setFormData({
        orderId: '',
        amount: '',
        paymentMethod: 'CREDIT_CARD',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardHolderName: ''
      });
      fetchPayments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Ödeme işlemi başarısız!');
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (paymentId) => {
    if (window.confirm('Bu ödemeyi iade etmek istediğinizden emin misiniz?')) {
      try {
        await api.post(`/api/payments/${paymentId}/refund`);
        toast.success('İade işlemi başarılı!');
        fetchPayments();
      } catch (error) {
        toast.error('İade işlemi başarısız!');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return '#ffc107';
      case 'COMPLETED': return '#28a745';
      case 'FAILED': return '#dc3545';
      case 'REFUNDED': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'PENDING': return 'Beklemede';
      case 'COMPLETED': return 'Tamamlandı';
      case 'FAILED': return 'Başarısız';
      case 'REFUNDED': return 'İade Edildi';
      default: return status;
    }
  };

  const getMethodText = (method) => {
    switch (method) {
      case 'CREDIT_CARD': return 'Kredi Kartı';
      case 'DEBIT_CARD': return 'Banka Kartı';
      case 'BANK_TRANSFER': return 'Banka Havalesi';
      case 'CASH': return 'Nakit';
      default: return method;
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>
            <CreditCard size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Ödeme Yönetimi
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn"
          >
            <Plus size={16} style={{ marginRight: '8px' }} />
            Yeni Ödeme
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Yeni Ödeme İşlemi</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Sipariş ID</label>
                <input
                  type="number"
                  name="orderId"
                  className="form-input"
                  value={formData.orderId}
                  onChange={handleChange}
                  required
                  placeholder="Sipariş ID"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tutar</label>
                <input
                  type="number"
                  name="amount"
                  className="form-input"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ödeme Yöntemi</label>
                <select
                  name="paymentMethod"
                  className="form-input"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="CREDIT_CARD">Kredi Kartı</option>
                  <option value="DEBIT_CARD">Banka Kartı</option>
                  <option value="BANK_TRANSFER">Banka Havalesi</option>
                  <option value="CASH">Nakit</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Kart Numarası</label>
                <input
                  type="text"
                  name="cardNumber"
                  className="form-input"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Son Kullanma Tarihi</label>
                <input
                  type="text"
                  name="expiryDate"
                  className="form-input"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  maxLength="5"
                />
              </div>

              <div className="form-group">
                <label className="form-label">CVV</label>
                <input
                  type="text"
                  name="cvv"
                  className="form-input"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength="3"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Kart Sahibi Adı</label>
              <input
                type="text"
                name="cardHolderName"
                className="form-input"
                value={formData.cardHolderName}
                onChange={handleChange}
                placeholder="Ad Soyad"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'İşleniyor...' : 'Ödeme Yap'}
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
          Ödemeler ({payments.length})
        </h3>

        {loading ? (
          <div className="loading">Ödemeler yükleniyor...</div>
        ) : (
          <div className="grid grid-2">
            {payments.map((payment) => (
              <div key={payment.id} className="card" style={{ margin: '8px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ color: '#333', marginBottom: '4px' }}>
                      Ödeme #{payment.id}
                    </h4>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                      Sipariş ID: {payment.orderId}
                    </p>
                  </div>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: getStatusColor(payment.status)
                  }}>
                    {getStatusText(payment.status)}
                  </span>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>
                      <DollarSign size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                      Tutar:
                    </span>
                    <span style={{ color: '#28a745', fontSize: '16px', fontWeight: 'bold' }}>
                      ₺{payment.amount}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>Yöntem:</span>
                    <span style={{ fontSize: '14px' }}>{getMethodText(payment.paymentMethod)}</span>
                  </div>

                  {payment.transactionId && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ color: '#666', fontSize: '14px' }}>İşlem ID:</span>
                      <span style={{ fontSize: '14px', fontFamily: 'monospace' }}>{payment.transactionId}</span>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>Tarih:</span>
                    <span style={{ fontSize: '14px' }}>
                      {new Date(payment.createdAt).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Eye size={14} style={{ marginRight: '4px' }} />
                    Detay
                  </button>
                  
                  {payment.status === 'COMPLETED' && (
                    <button
                      onClick={() => handleRefund(payment.id)}
                      className="btn btn-danger"
                      style={{ flex: 1, padding: '8px' }}
                    >
                      İade Et
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentForm;
