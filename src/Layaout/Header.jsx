import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import Cart from '../Modulos/Home/Cart/components/cart';

const Header = () => {
    const { getTotalItems } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const totalItems = getTotalItems();

    return (
        <>
            <header className="app-header">
                <div className="header-content">
                    <h1 className="header-title">Store supreme</h1>
                    <button
                        className="cart-icon-btn"
                        onClick={() => setIsCartOpen(true)}
                    >
                        🛒
                        {totalItems > 0 && (
                            <span className="cart-badge">{totalItems}</span>
                        )}
                    </button>
                </div>
            </header>
            <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
};

export default Header;
