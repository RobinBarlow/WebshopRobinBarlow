import React from 'react';

const Product = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p style={{fontSize: '1.2rem', color: '#555'}}>
                {product.price.toFixed(2)}€
            </p>

            <div style={{marginTop: 'auto'}}>
                <button className="btn-details">View Details</button>
                <button className="btn-add" onClick={() => onAddToCart(product)}>
                    Add to cart
                </button>
            </div>
        </div>
    );
};

export default Product;