import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ProductCard from './ProductCard';

const ProductsGrid = ({ products, showBuyQuery }) => {
  const { t } = useLanguage();

  return (
    <div className="products-grid" id="productsGrid">
      {products.length > 0 ? (
        products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            showBuyQuery={showBuyQuery} 
          />
        ))
      ) : (
        <div className="no-products-message">
          {t('no_products')}
        </div>
      )}
    </div>
  );
};

export default ProductsGrid;