// src/App.jsx
import React from 'react';
import products from "./data/product";
import ProductCard from './components/ProductCard';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      {/* ข้อ 2: เปลี่ยนชื่อร้านค้าตามที่ต้องการตรงนี้ */}
      <h1>Pluem Super Shop</h1> 
      <p>Show Products</p>
      
      <div className="product-list">
        {products.map((prod) => (
          <ProductCard
            key={prod.id}
            name={prod.name}
            price={prod.price}
            category={prod.category}
            image={prod.image}
            // --- ส่ง Props เพิ่มเติมไปที่คอมโพเนนต์การ์ด ---
            stock={prod.stock}
            isReady={prod.isReady}
            isBestSeller={prod.isBestSeller}
          />
        ))}
      </div>
    </div>
  );
};

export default App;