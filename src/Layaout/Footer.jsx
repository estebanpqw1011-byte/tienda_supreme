import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Supreme Box</h3>
                    <p>Supreme es una marca de ropa streetwear fundada en 1994 en Nueva York. Es conocida por sus diseños exclusivos, su logo rojo con letras blancas y sus lanzamientos limitados que la han convertido en una de las marcas más influyentes en la cultura urbana y del skate. 👕🔥</p>
                    <div className="social-links">
                        <span>Síguenos en:</span>
                        <div className="social-icons">
                            <span>📘</span>
                            <span>📷</span>
                            <span>🐦</span>
                        </div>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>✨ Nuestras Características</h4>
                    <ul>
                        <li> ropa de alta calidad</li>
                        <li>🚚 Entregas rapidas y seguras </li>
                        <li>🏡 Productos exportados </li>
                        <li>🎨 Diseño Único</li>
                        <li>💚 Calidad Garantizada</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>📞 Contacto Rápido</h4>
                    <div className="contact-quick">
                        <p>📱 WhatsApp: {import.meta.env.VITE_WHATSAPP_NUMERO}</p>
                        <p>📧 Email: {import.meta.env.VITE_EMAIL}</p>
                        <p>📍 {import.meta.env.VITE_ADDRESS}</p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>© {currentYear} Organi.Live. Todos los derechos reservados. Hecho con 💚 para un mundo más saludable.</p>
                    <div className="footer-badges">
                        <span className="badge">🌱 Certificado Orgánico</span>
                        <span className="badge">♻️ Eco-Friendly</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
