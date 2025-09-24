import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ProductCard = ({ product, showBuyQuery }) => {
  const { currentLang } = useLanguage();

  // Price ranges for each product
  const priceRanges = {
    1: "₹7,250-8,600 per qtls", // 1121 Basmati
    2: "₹6,100-7,050 per qtls", // 1509 Basmati
    3: "₹6,350-7,050 per qtls", // 1401 Basmati
    4: "₹5,350-6,000 per qtls", // Pusa Basmati
    6: "₹6,550-7,300 per qtls", // 1718 Basmati
    8: "₹5,800-6,200 per qtls", // Sugandha
    9: "₹4,875-5,200 per qtls", // Sharbati
    10: "₹4,300-4,450 per qtls", // PR-11/14
    11: "₹5,500-6,500 per qtls", // PR-06/47
    12: "₹4,600-5,200 per qtls", // RH-10
    13: "₹4,025-4,050 per qtls", // Sona Masoori
    14: "₹5,100-6,000 per qtls", // Long Grain
    15: "₹5,400-6,400 per qtls", // IR-8
    16: "₹3,550-3,575 per qtls", // GR-11
    17: "₹3,075-3,400 per qtls", // Swarna
    18: "₹6,100-7,200 per qtls", // Kalizeera
    19: "₹5,300-6,300 per qtls"  // Ponni Rice
  };

  return (
    <div className="product-card glass" onClick={() => showBuyQuery(product.id)}>
      <img src={product.image} alt={product.name[currentLang]} className="product-image" />
      <div className="product-content">
        <h3 className="product-name">{product.name[currentLang]}</h3>
        <p className="product-desc">{product.desc[currentLang]}</p>
        <div className="product-footer">
          <p className="product-price">{priceRanges[product.id]}</p>
          <div className="product-footer-bottom">
            <span className="product-category">{product.category}</span>
            <button className="btn-view-details">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;