import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { User, Save, Edit, UserCheck } from 'lucide-react';
import api from '../services/api';

const UserProfileForm = ({ token }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [formData, setFormData] = useState({
    userId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    dateOfBirth: '',
    gender: '',
    bio: ''
  });

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/users/profiles');
      setProfiles(response.data);
    } catch (error) {
      toast.error('Profil bilgileri yüklenirken hata oluştu!');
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
      const profileData = {
        ...formData,
        userId: parseInt(formData.userId)
      };

      if (editingProfile) {
        await api.put(`/api/users/${editingProfile.id}/profile`, profileData);
        toast.success('Profil güncellendi!');
      } else {
        await api.post('/api/users/profiles', profileData);
        toast.success('Profil oluşturuldu!');
      }

      setShowForm(false);
      setEditingProfile(null);
      setFormData({
        userId: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: '',
        postalCode: '',
        dateOfBirth: '',
        gender: '',
        bio: ''
      });
      fetchProfiles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Profil kaydedilemedi!');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (profile) => {
    setEditingProfile(profile);
    setFormData({
      userId: profile.userId.toString(),
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      email: profile.email || '',
      phone: profile.phone || '',
      address: profile.address || '',
      city: profile.city || '',
      country: profile.country || '',
      postalCode: profile.postalCode || '',
      dateOfBirth: profile.dateOfBirth || '',
      gender: profile.gender || '',
      bio: profile.bio || ''
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>
            <User size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Kullanıcı Profil Yönetimi
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn"
          >
            <UserCheck size={16} style={{ marginRight: '8px' }} />
            Yeni Profil
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>
            {editingProfile ? 'Profil Düzenle' : 'Yeni Profil Oluştur'}
          </h3>
          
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
                <label className="form-label">Ad</label>
                <input
                  type="text"
                  name="firstName"
                  className="form-input"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Ad"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Soyad</label>
                <input
                  type="text"
                  name="lastName"
                  className="form-input"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Soyad"
                />
              </div>

              <div className="form-group">
                <label className="form-label">E-posta</label>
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

              <div className="form-group">
                <label className="form-label">Telefon</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+90 5XX XXX XX XX"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Cinsiyet</label>
                <select
                  name="gender"
                  className="form-input"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Seçiniz</option>
                  <option value="MALE">Erkek</option>
                  <option value="FEMALE">Kadın</option>
                  <option value="OTHER">Diğer</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Doğum Tarihi</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  className="form-input"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Şehir</label>
                <input
                  type="text"
                  name="city"
                  className="form-input"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Şehir"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ülke</label>
                <input
                  type="text"
                  name="country"
                  className="form-input"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Ülke"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Posta Kodu</label>
                <input
                  type="text"
                  name="postalCode"
                  className="form-input"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="Posta kodu"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Adres</label>
              <textarea
                name="address"
                className="form-textarea"
                value={formData.address}
                onChange={handleChange}
                placeholder="Tam adres"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Hakkında</label>
              <textarea
                name="bio"
                className="form-textarea"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Kendiniz hakkında kısa bilgi"
                rows="4"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Kaydediliyor...' : (
                  <>
                    <Save size={16} style={{ marginRight: '8px' }} />
                    {editingProfile ? 'Güncelle' : 'Kaydet'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProfile(null);
                  setFormData({
                    userId: '',
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    address: '',
                    city: '',
                    country: '',
                    postalCode: '',
                    dateOfBirth: '',
                    gender: '',
                    bio: ''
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
          Kullanıcı Profilleri ({profiles.length})
        </h3>

        {loading ? (
          <div className="loading">Profiller yükleniyor...</div>
        ) : (
          <div className="grid grid-2">
            {profiles.map((profile) => (
              <div key={profile.id} className="card" style={{ margin: '8px 0' }}>
                <div style={{ marginBottom: '12px' }}>
                  <h4 style={{ color: '#333', marginBottom: '8px' }}>
                    {profile.firstName} {profile.lastName}
                  </h4>
                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                    <strong>Kullanıcı ID:</strong> {profile.userId}
                  </p>
                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                    <strong>E-posta:</strong> {profile.email}
                  </p>
                  {profile.phone && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>Telefon:</strong> {profile.phone}
                    </p>
                  )}
                  {profile.city && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>Şehir:</strong> {profile.city}, {profile.country}
                    </p>
                  )}
                  {profile.gender && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                      <strong>Cinsiyet:</strong> {profile.gender === 'MALE' ? 'Erkek' : profile.gender === 'FEMALE' ? 'Kadın' : 'Diğer'}
                    </p>
                  )}
                  {profile.bio && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                      <strong>Hakkında:</strong> {profile.bio}
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleEdit(profile)}
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '8px' }}
                  >
                    <Edit size={14} style={{ marginRight: '4px' }} />
                    Düzenle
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

export default UserProfileForm;
