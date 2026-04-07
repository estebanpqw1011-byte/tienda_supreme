#!/bin/bash
echo "🌱 Verificando acceso a Google Sheets para Organi.Live..."
echo ""

SHEET_ID="1LqWPM0-gp3tpSnhnOrcngP3Y0xa5YoBHJVmlqdjsFZM"
URL="https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv"

echo "📊 URL de la hoja: $URL"
echo "🔍 Verificando acceso..."
echo ""

if command -v curl &> /dev/null; then
    RESPONSE=$(curl -s -w "HTTPSTATUS:%{http_code}" "$URL")
    HTTP_CODE=$(echo "$RESPONSE" | tr -d '\n' | sed -e 's/.*HTTPSTATUS://')
    CONTENT=$(echo "$RESPONSE" | sed -e 's/HTTPSTATUS:.*//g')

    echo "📡 Código de respuesta: $HTTP_CODE"

    if [ "$HTTP_CODE" -eq 200 ]; then
        echo "✅ ¡ÉXITO! La hoja está compartida públicamente."
        echo ""
        echo "📋 Datos encontrados:"
        LINE_COUNT=$(echo "$CONTENT" | wc -l)
        echo "   - Filas totales: $LINE_COUNT"

        if [ "$LINE_COUNT" -gt 0 ]; then
            echo "   - Primera fila (encabezados):"
            echo "     $(echo "$CONTENT" | head -1)"
        fi

        if [ "$LINE_COUNT" -gt 1 ]; then
            echo "   - Segunda fila (primer producto):"
            echo "     $(echo "$CONTENT" | head -2 | tail -1)"
        fi

        echo ""
        echo "🎉 ¡Los productos deberían aparecer en http://localhost:5174!"
        echo "   Si no aparecen, refresca la página (F5)"

    else
        echo "❌ ERROR: La hoja NO está compartida públicamente."
        echo ""
        echo "📝 PASOS PARA CONFIGURAR:"
        echo "1. Abre tu hoja de cálculo en Google Sheets"
        echo "2. Haz clic en el botón 'Compartir' (azul, esquina superior derecha)"
        echo "3. Cambia los permisos a 'Cualquier persona con el enlace puede ver'"
        echo "4. Copia la URL completa y pégala en el archivo .env"
        echo "5. Ejecuta este script nuevamente: ./verificar-sheets.sh"
        echo ""
        echo "🔗 URL actual en .env:"
        echo "   https://docs.google.com/spreadsheets/d/1LqWPM0-gp3tpSnhnOrcngP3Y0xa5YoBHJVmlqdjsFZM/edit?gid=0#gid=0"
    fi
else
    echo "❌ curl no está instalado. Instálalo o usa verificar-sheets.bat en Windows."
fi

echo ""
echo "💡 Mientras configuras Google Sheets, la página muestra productos de ejemplo."