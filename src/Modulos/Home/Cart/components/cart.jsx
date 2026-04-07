import React, { useState } from 'react';
import { useCart } from '../../../../context/CartContext';
import { sendOrderToWhatsApp, openWhatsAppChat } from '../../../../services/whatsappService';
import './cart.css';

export default function Cart({ isOpen, onClose }) {
    const { cartItems, removeFromCart, getTotalPrice, clearCart } = useCart();
    const [showCheckout, setShowCheckout] = useState(false);
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomerInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSendToWhatsApp = () => {
        if (!customerInfo.name || !customerInfo.phone) {
            alert('Por favor completa tu nombre y teléfono');
            return;
        }

        const whatsappUrl = sendOrderToWhatsApp(cartItems, customerInfo);
        if (whatsappUrl) {
            openWhatsAppChat(whatsappUrl);
            
            // Limpiar carrito y formulario después de enviar
            setTimeout(() => {
                clearCart();
                setShowCheckout(false);
                setCustomerInfo({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                });
                onClose();
                alert('¡Gracias por tu compra! El vendedor se pondrá en contacto contigo pronto.');
            }, 1000);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>🛒 Mi Carrito</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="cart-body">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Tu carrito está vacío</p>
                            <p className="empty-icon">🛍️</p>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <div className="item-info">
                                            <h4>{item.name || item.title}</h4>
                                            <p className="item-price">
                                                ${item.price.toLocaleString('es-CO')} x {item.quantity}
                                            </p>
                                            <p className="item-subtotal">
                                                Subtotal: ${(item.price * item.quantity).toLocaleString('es-CO')}
                                            </p>
                                        </div>
                                        <button
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-total">
                                <h3>Total: ${getTotalPrice().toLocaleString('es-CO')}</h3>
                            </div>

                            {!showCheckout ? (
                                <button
                                    className="checkout-btn"
                                    onClick={() => setShowCheckout(true)}
                                >
                                    Proceder al Pago
                                </button>
                            ) : (
                                <div className="checkout-form">
                                    <h3>Información de Entrega</h3>
                                    
                                    <div className="form-group">
                                        <label>Nombre *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={customerInfo.name}
                                            onChange={handleInputChange}
                                            placeholder="Tu nombre"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>WhatsApp *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={customerInfo.phone}
                                            onChange={handleInputChange}
                                            placeholder="Ej: 573001234567"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={customerInfo.email}
                                            onChange={handleInputChange}
                                            placeholder="tu@email.com"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Dirección</label>
                                        <textarea
                                            name="address"
                                            value={customerInfo.address}
                                            onChange={handleInputChange}
                                            placeholder="Dirección de entrega"
                                            rows="3"
                                        ></textarea>
                                    </div>

                                    <div className="checkout-buttons">
                                        <button
                                            className="back-btn"
                                            onClick={() => setShowCheckout(false)}
                                        >
                                            Volver
                                        </button>
                                        <button
                                            className="whatsapp-btn"
                                            onClick={handleSendToWhatsApp}
                                        >
                                            📱 Enviar por WhatsApp
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
