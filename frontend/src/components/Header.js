import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Home } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '16px 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <ShoppingCart size={32} />
            <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>
              E-Commerce Frontend
            </h1>
          </div>

          <nav style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Home size={20} />
              Ana Sayfa
            </Link>
            
            <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>
              Ürünler
            </Link>
            
            <Link to="/orders" style={{ color: 'white', textDecoration: 'none' }}>
              Siparişler
            </Link>
            
            <Link to="/payments" style={{ color: 'white', textDecoration: 'none' }}>
              Ödemeler
            </Link>
            
            <Link to="/notifications" style={{ color: 'white', textDecoration: 'none' }}>
              Bildirimler
            </Link>

            {user ? (
              <>
                <Link to="/profile" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <User size={20} />
                  {user.username}
                </Link>
                <button 
                  onClick={onLogout}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: 'none',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <LogOut size={16} />
                  Çıkış
                </button>
              </>
            ) : (
              <Link to="/auth" style={{ color: 'white', textDecoration: 'none' }}>
                Giriş/Kayıt
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
