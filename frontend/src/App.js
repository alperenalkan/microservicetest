import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AuthForm from './components/AuthForm';
import ProductForm from './components/ProductForm';
import OrderForm from './components/OrderForm';
import PaymentForm from './components/PaymentForm';
import NotificationForm from './components/NotificationForm';
import UserProfileForm from './components/UserProfileForm';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogin = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={handleLogout} />
        
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route 
              path="/auth" 
              element={<AuthForm onLogin={handleLogin} />} 
            />
            <Route 
              path="/products" 
              element={<ProductForm token={token} />} 
            />
            <Route 
              path="/orders" 
              element={<OrderForm token={token} />} 
            />
            <Route 
              path="/payments" 
              element={<PaymentForm token={token} />} 
            />
            <Route 
              path="/notifications" 
              element={<NotificationForm token={token} />} 
            />
            <Route 
              path="/profile" 
              element={<UserProfileForm token={token} />} 
            />
          </Routes>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
}

export default App;
