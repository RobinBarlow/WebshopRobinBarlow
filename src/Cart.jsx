import React from 'react';
import LineItem from './LineItem.jsx';

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
    const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

    return (
        <div className="cart-container">
            <h2>Your Shopping Cart</h2>

            <div className="cart-header">
                <span>Item</span>
                <span>Quantity</span>
                <span>Price</span>
                <span>Item Total</span>
            </div>

            <div className="cart-items-list">
                {cartItems.length === 0 ? <p style={{padding:'20px'}}>Cart is empty</p> : null}

                {cartItems.map(item => (
                    <LineItem
                        key={item.id}
                        item={item}
                        updateQuantity={updateQuantity}
                        removeFromCart={removeFromCart}
                    />
                ))}
            </div>

            <div className="cart-footer">
                <h3>Total: {total}€</h3>
            </div>
        </div>
    );
};

export default Cart;