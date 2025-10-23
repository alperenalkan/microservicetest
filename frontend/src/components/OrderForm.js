import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { ShoppingCart, Plus, Eye, Package } from 'lucide-react';
import api from '../services/api';

const OrderForm = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    shippingAddress: '',
    notes: '',
    orderItems: [{ productId: '', quantity: 1 }]
  });

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      toast.error('Siparişler yüklenirken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await api.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      toast.error('Ürünler yüklenirken hata oluştu!');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOrderItemChange = (index, field, value) => {
    const newOrderItems = [...formData.orderItems];
    newOrderItems[index][field] = value;
    setFormData({
      ...formData,
      orderItems: newOrderItems
    });
  };

  const addOrderItem = () => {
    setFormData({
      ...formData,
      orderItems: [...formData.orderItems, { productId: '', quantity: 1 }]
    });
  };

  const removeOrderItem = (index) => {
    if (formData.orderItems.length > 1) {
      const newOrderItems = formData.orderItems.filter((_, i) => i !== index);
      setFormData({
        ...formData,
        orderItems: newOrderItems
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        ...formData,
        orderItems: formData.orderItems.map(item => ({
          ...item,
          quantity: parseInt(item.quantity)
        }))
      };

      await api.post('/api/orders', orderData);
      toast.success('Sipariş oluşturuldu!');
      setShowForm(false);
      setFormData({
        userId: '',
        shippingAddress: '',
        notes: '',
        orderItems: [{ productId: '', quantity: 1 }]
      });
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Bir hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return '#ffc107';
      case 'CONFIRMED': return '#17a2b8';
      case 'SHIPPED': return '#007bff';
      case 'DELIVERED': return '#28a745';
      case 'CANCELLED': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'PENDING': return 'Beklemede';
      case 'CONFIRMED': return 'Onaylandı';
      case 'SHIPPED': return 'Kargoya Verildi';
      case 'DELIVERED': return 'Teslim Edildi';
      case 'CANCELLED': return 'İptal Edildi';
      default: return status;
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>
            <ShoppingCart size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Sipariş Yönetimi
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn"
          >
            <Plus size={16} style={{ marginRight: '8px' }} />
            Yeni Sipariş
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Yeni Sipariş Oluştur</h3>
          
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
                <label className="form-label">Teslimat Adresi</label>
                <input
                  type="text"
                  name="shippingAddress"
                  className="form-input"
                  value={formData.shippingAddress}
                  onChange={handleChange}
                  required
                  placeholder="Teslimat adresi"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notlar</label>
              <textarea
                name="notes"
                className="form-textarea"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Sipariş notları"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Sipariş Ürünleri</label>
              {formData.orderItems.map((item, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  gap: '12px', 
                  alignItems: 'end', 
                  marginBottom: '12px',
                  padding: '12px',
                  border: '1px solid #e1e5e9',
                  borderRadius: '8px'
                }}>
                  <div style={{ flex: 2 }}>
                    <label className="form-label">Ürün</label>
                    <select
                      className="form-input"
                      value={item.productId}
                      onChange={(e) => handleOrderItemChange(index, 'productId', e.target.value)}
                      required
                    >
                      <option value="">Ürün seçin</option>
                      {products.map(product => (
                        <option key={product._id} value={product._id}>
                          {product.name} - ₺{product.price}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Miktar</label>
                    <input
                      type="number"
                      className="form-input"
                      value={item.quantity}
                      onChange={(e) => handleOrderItemChange(index, 'quantity', e.target.value)}
                      required
                      min="1"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeOrderItem(index)}
                    className="btn btn-danger"
                    disabled={formData.orderItems.length === 1}
                    style={{ padding: '8px 12px' }}
                  >
                    Sil
                  </button>
                </div>
              ))}
              
              <button
                type="button"
                onClick={addOrderItem}
                className="btn btn-secondary"
                style={{ marginTop: '8px' }}
              >
                <Plus size={16} style={{ marginRight: '8px' }} />
                Ürün Ekle
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Oluşturuluyor...' : 'Sipariş Oluştur'}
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
          Siparişler ({orders.length})
        </h3>

        {loading ? (
          <div className="loading">Siparişler yükleniyor...</div>
        ) : (
          <div className="grid grid-2">
            {orders.map((order) => (
              <div key={order.id} className="card" style={{ margin: '8px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ color: '#333', marginBottom: '4px' }}>
                      Sipariş #{order.id}
                    </h4>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                      Kullanıcı ID: {order.userId}
                    </p>
                  </div>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: getStatusColor(order.status)
                  }}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                    <strong>Teslimat:</strong> {order.shippingAddress}
                  </p>
                  {order.notes && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>Notlar:</strong> {order.notes}
                    </p>
                  )}
                  <p style={{ color: '#28a745', fontSize: '16px', fontWeight: 'bold' }}>
                    Toplam: ₺{order.totalAmount}
                  </p>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <h5 style={{ color: '#333', marginBottom: '8px' }}>Ürünler:</h5>
                  {order.orderItems?.map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      padding: '4px 0',
                      borderBottom: '1px solid #f0f0f0'
                    }}>
                      <span style={{ fontSize: '14px' }}>{item.productName}</span>
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        {item.quantity} x ₺{item.unitPrice}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Eye size={14} style={{ marginRight: '4px' }} />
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

export default OrderForm;
