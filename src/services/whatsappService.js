/**
 * Servicio para enviar mensajes a WhatsApp
 */

export const sendOrderToWhatsApp = (cartItems, customerInfo = {}) => {
    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMERO;
    
    if (!whatsappNumber) {
        console.error('Número de WhatsApp no configurado en .env');
        return null;
    }

    // Generar mensaje del pedido
    let message = '🛒 *NUEVO PEDIDO*\n\n';
    message += '*Productos:*\n';
    
    let totalPrice = 0;
    cartItems.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        totalPrice += subtotal;
        message += `${index + 1}. ${item.name || item.title}\n`;
        message += `   Cantidad: ${item.quantity}\n`;
        message += `   Precio unitario: $${item.price.toLocaleString('es-CO')}\n`;
        message += `   Subtotal: $${subtotal.toLocaleString('es-CO')}\n\n`;
    });

    message += `*TOTAL: $${totalPrice.toLocaleString('es-CO')}*\n\n`;

    // Agregar información del cliente si existe
    if (customerInfo.name) {
        message += `*Cliente:* ${customerInfo.name}\n`;
    }
    if (customerInfo.email) {
        message += `*Email:* ${customerInfo.email}\n`;
    }
    if (customerInfo.phone) {
        message += `*Teléfono:* ${customerInfo.phone}\n`;
    }
    if (customerInfo.address) {
        message += `*Dirección:* ${customerInfo.address}\n`;
    }

    message += `\n_Pedido enviado desde tienda online_`;

    // Crear URL de WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    return whatsappUrl;
};

export const openWhatsAppChat = (whatsappUrl) => {
    if (whatsappUrl) {
        window.open(whatsappUrl, '_blank');
    }
};
