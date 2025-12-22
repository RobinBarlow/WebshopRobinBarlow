import React from 'react';

const LineItem = ({ item, updateQuantity, removeFromCart }) => {
    return (
        <div className="line-item">
            <div className="item-info">
                <img src={item.img} alt={item.name} className="item-thumb" />
                <div>
                    <strong>{item.name}</strong><br/>
                </div>
            </div>

            {/* 2. Spalte: Quantity */}
            <div className="item-quantity">
                <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                />
                <button onClick={() => removeFromCart(item.id)} className="delete-btn">delete</button>
            </div>

        </div>
    );
};

export default LineItem;