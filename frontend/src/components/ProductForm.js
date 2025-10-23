import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Package, Plus, Edit, Trash2, Search } from 'lucide-react';
import api from '../services/api';

const ProductForm = ({ token }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    brand: '',
    sku: '',
    images: '',
    active: true
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      toast.error('Ürünler yüklenirken hata oluştu!');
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
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        images: formData.images ? formData.images.split(',').map(img => img.trim()) : []
      };

      if (editingProduct) {
        await api.put(`/api/products/${editingProduct._id}`, productData);
        toast.success('Ürün güncellendi!');
      } else {
        await api.post('/api/products', productData);
        toast.success('Ürün eklendi!');
      }

      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        brand: '',
        sku: '',
        images: '',
        active: true
      });
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Bir hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
      category: product.category,
      brand: product.brand,
      sku: product.sku || '',
      images: product.images ? product.images.join(', ') : '',
      active: product.active
    });
    setShowForm(true);
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      try {
        await api.delete(`/api/products/${productId}`);
        toast.success('Ürün silindi!');
        fetchProducts();
      } catch (error) {
        toast.error('Ürün silinirken hata oluştu!');
      }
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>
            <Package size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Ürün Yönetimi
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn"
          >
            <Plus size={16} style={{ marginRight: '8px' }} />
            Yeni Ürün
          </button>
        </div>

        <div className="form-group">
          <div style={{ position: 'relative' }}>
            <Search size={20} style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: '#666' 
            }} />
            <input
              type="text"
              className="form-input"
              placeholder="Ürün ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
          </div>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>
            {editingProduct ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Ürün Adı</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ürün adı"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Fiyat</label>
                <input
                  type="number"
                  name="price"
                  className="form-input"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stok</label>
                <input
                  type="number"
                  name="stock"
                  className="form-input"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Kategori</label>
                <input
                  type="text"
                  name="category"
                  className="form-input"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  placeholder="Kategori"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Marka</label>
                <input
                  type="text"
                  name="brand"
                  className="form-input"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                  placeholder="Marka"
                />
              </div>

              <div className="form-group">
                <label className="form-label">SKU</label>
                <input
                  type="text"
                  name="sku"
                  className="form-input"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="SKU kodu"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Açıklama</label>
              <textarea
                name="description"
                className="form-textarea"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Ürün açıklaması"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Resimler (virgülle ayırın)</label>
              <input
                type="text"
                name="images"
                className="form-input"
                value={formData.images}
                onChange={handleChange}
                placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Kaydediliyor...' : (editingProduct ? 'Güncelle' : 'Ekle')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                  setFormData({
                    name: '',
                    description: '',
                    price: '',
                    stock: '',
                    category: '',
                    brand: '',
                    sku: '',
                    images: '',
                    active: true
                  });
                }}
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
          Ürünler ({filteredProducts.length})
        </h3>

        {loading ? (
          <div className="loading">Ürünler yükleniyor...</div>
        ) : (
          <div className="grid grid-3">
            {filteredProducts.map((product) => (
              <div key={product._id} className="card" style={{ margin: '8px 0' }}>
                <div style={{ marginBottom: '12px' }}>
                  <h4 style={{ color: '#333', marginBottom: '8px' }}>{product.name}</h4>
                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                    {product.description}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 'bold', color: '#28a745' }}>
                      ₺{product.price}
                    </span>
                    <span style={{ color: '#666' }}>
                      Stok: {product.stock}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    <div>Kategori: {product.category}</div>
                    <div>Marka: {product.brand}</div>
                    {product.sku && <div>SKU: {product.sku}</div>}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleEdit(product)}
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Edit size={14} style={{ marginRight: '4px' }} />
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="btn btn-danger"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Trash2 size={14} style={{ marginRight: '4px' }} />
                    Sil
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

export default ProductForm;
