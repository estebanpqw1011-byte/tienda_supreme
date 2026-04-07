# 🌱 Tienda de Productos Orgánicos - Organi.Live

Una tienda en línea moderna y atractiva para productos orgánicos, construida con React + Vite.

## 🚀 Inicio Rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar Google Sheets (Opcional)
Para mostrar tus productos reales desde Excel/Google Sheets:

#### a) Crear la hoja de cálculo
1. Crea una nueva hoja en [Google Sheets](https://sheets.google.com)
2. Agrega los siguientes encabezados en la primera fila:
   - **Nombre/Producto**: Nombre del producto
   - **Precio**: Precio en pesos colombianos
   - **Stock/Cantidad**: Cantidad disponible
   - **Descripción**: Descripción del producto
   - **Categoría**: Categoría del producto
   - **Imagen**: URL de la imagen del producto

#### b) Compartir públicamente
1. Haz clic en **"Compartir"** (botón azul)
2. Cambia los permisos a **"Cualquier persona con el enlace puede ver"**
3. Copia la URL completa de la hoja

#### c) Configurar en el proyecto
1. Abre el archivo `.env`
2. Reemplaza la URL en `VITE_GOOGLE_SHEET_ENDPOINT` con tu URL de Google Sheets
3. Ejecuta el script de verificación:
   ```bash
   verificar-sheets.bat
   ```

### 3. Ejecutar la aplicación
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📋 Formato de Datos en Google Sheets

Ejemplo de estructura de datos:

| Nombre | Precio | Stock | Descripción | Categoría | Imagen |
|--------|--------|-------|-------------|-----------|--------|
| Tomates Cherry Orgánicos | 8500 | 50 | Frescos y dulces, cultivados sin pesticidas | Verduras | https://ejemplo.com/tomates.jpg |
| Miel de Abejas Natural | 22000 | 15 | 100% pura, sin conservantes | Despensa | https://ejemplo.com/miel.jpg |

## 🛠️ Tecnologías Utilizadas

- **React 19** - Framework de UI moderno
- **Vite** - Build tool ultrarrápido
- **React Router** - Navegación SPA
- **Google Sheets API** - Integración con hojas de cálculo
- **CSS Moderno** - Animaciones y diseño responsivo

## 📱 Características

- ✅ Diseño responsivo (móvil, tablet, desktop)
- ✅ Animaciones suaves y modernas
- ✅ Integración con Google Sheets
- ✅ Carrito de compras (en desarrollo)
- ✅ Tema personalizable
- ✅ Optimizado para SEO

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Vista previa de producción
- `npm run lint` - Ejecuta ESLint

## 📞 Contacto

Para soporte técnico o preguntas:
- Email: estebanpqw1011@gmail.com
- WhatsApp: +57 3044831998
