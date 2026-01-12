import React, { useState } from 'react';
import Cart from './Cart';
import Product from "./Produkt.jsx";

const PRODUCTS = [
    { id: 1, name: "City Police Station", price: 99.99, img: "https://via.placeholder.com/200?text=Police+Station" },
    { id: 2, name: "City Fire Truck", price: 49.99, img: "https://via.placeholder.com/200?text=Fire+Truck" },
    { id: 3, name: "City Passenger Train", price: 129.99, img: "https://via.placeholder.com/200?text=Passenger+Train" },
    { id: 4, name: "Space Rover", price: 69.99, img: "https://via.placeholder.com/200?text=Space+Rover" },
    { id: 5, name: "Medieval Castle", price: 159.99, img: "https://via.placeholder.com/200?text=Castle" }
];

const Shop = () => {
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (id, amount) => {
        if (amount < 1) return;
        setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: amount } : item));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    return (
        <div>
            <header className="shop-header">
                <div className="logo-placeholder">LEGO Store</div>
                <div className="nav-buttons">
                    <button onClick={() => setShowCart(false)}>Produkte</button>
                    <button onClick={() => setShowCart(true)}>Warenkorb ({cart.length})
                    </button>
                </div>
            </header>
            <main>
                {showCart ? (
                    <Cart
                        cartItems={cart}
                        updateQuantity={updateQuantity}
                        removeFromCart={removeFromCart}
                    />
                ) : (
                    <div>
                        <h2>Product Overview</h2>
                        <div className="product-grid">
                            {PRODUCTS.map(product => (
                                <Product
                                    key={product.id}
                                    product={product}
                                    onAddToCart={addToCart}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Shop;