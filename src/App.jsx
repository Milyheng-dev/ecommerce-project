import './App.css';
import HomePage from './pages/HomePage';
import { Route, Routes } from 'react-router';
import CheckoutPage from './pages/CheckoutPage';
import Orders from './pages/Orders';
import Tracking from './pages/Tracking';
import { useEffect, useState } from 'react';
import ProductDetail from './pages/ProductDetail';
import axios from 'axios';

function App() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get('/api/cart-items?expand=product')
      .then((response) => {
        setCartItems(response.data);
      });
  });
  return (
    <Routes>
      <Route path="/" element={<HomePage cartItems={cartItems} />} />
      <Route
        path="/checkout"
        element={<CheckoutPage cartItems={cartItems} />}
      />
      <Route path="/orders" element={<Orders />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/detail" element={<ProductDetail />} />
    </Routes>
  );
}

export default App
