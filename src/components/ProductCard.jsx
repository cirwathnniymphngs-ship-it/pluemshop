// src/components/ProductCard.jsx
import React from 'react';

const ProductCard = ({ name, price, category, image, stock, isReady, isBestSeller }) => {
  return (
    <div className="product-card">
      {/* ข้อ 7: ถ้าเป็นสินค้าขายดี ให้แสดงป้ายข้อความ */}
      {isBestSeller && <span className="badge bestseller">สินค้าขายดี</span>}

      {/* ล็อครูปภาพให้อยู่ในกล่อง และจัดการให้รูปคลุมพื้นที่สวยงาม ไม่บิดเบี้ยว */}
      <div className="image-placeholder">
        <img 
          src={image} 
          alt={name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* กลุ่มข้อความที่จะยืดตัวดันให้ความสูงการ์ดเท่ากัน */}
      <div className="card-content">
        <h2 className="product-name">{name}</h2>
        <p>Categories : {category}</p>
        <p>ราคา : {price} บาท</p>

        {/* ข้อ 5: เพิ่มข้อมูลจำนวนสินค้า stock */}
        <p>คงเหลือ : {stock} ชิ้น</p>

        {/* ข้อ 6: เพิ่มข้อความ "พร้อมขาย" หรือ "สินค้าหมด" */}
        {isReady ? (
          <span className="status ready">พร้อมขาย</span>
        ) : (
          <span className="status out-of-stock">สินค้าหมด</span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;