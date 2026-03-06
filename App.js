import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MyProvider } from './contexts/MyContext';
import Menu from './components/MenuComponent';
import ProductList from './components/ProductListComponent';
import ProductDetail from './components/ProductDetailComponent';
import Cart from './components/CartComponent';

function App() {
  return (
    <MyProvider>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </MyProvider>
  );
}
export default App;