// Script temporal para probar el parsing de Google Sheets
const csvText = `Id,Nombre,Descripcion,Precio,Stock,Categoría,Imagen
1,Supreme Box Logo Tee,Camiseta clásica con logo box frontal,320000,15,Camisetas,https://d2cva83hdk3
2,Supreme Small Logo Tee,Camiseta básica con logo pequeño,280000,20,Camisetas,https://images.stockx`;

const rows = csvText.split('\n').filter(row => row.trim() !== '');
console.log('Total filas:', rows.length);

const headers = rows[0].split(',');
console.log('Headers:', headers);

const products = [];

for (let i = 1; i < rows.length; i++) {
    const values = rows[i].split(',');
    console.log(`Fila ${i} valores:`, values);

    const product = {};
    headers.forEach((header, index) => {
        const cleanHeader = header.toLowerCase().trim();
        const value = values[index] ? values[index].trim() : '';

        if (cleanHeader.includes('nombre') || cleanHeader.includes('producto')) product.name = value;
        else if (cleanHeader.includes('precio')) product.price = parseFloat(value.replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
        else if (cleanHeader.includes('stock') || cleanHeader.includes('cantidad')) product.stock = parseInt(value) || 0;
        else if (cleanHeader.includes('descripcion') || cleanHeader.includes('descripción')) product.description = value;
        else if (cleanHeader.includes('categoria') || cleanHeader.includes('categoría')) product.category = value;
        else if (cleanHeader.includes('imagen') || cleanHeader.includes('foto')) product.image = value;
        else product[cleanHeader] = value;
    });

    if (product.name) {
        product.id = i;
        products.push(product);
    }
}

console.log('Productos parseados:', products);