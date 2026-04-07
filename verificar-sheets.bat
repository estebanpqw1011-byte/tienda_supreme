@echo off
echo Verificando acceso a Google Sheets...
echo.

node -e "
const SHEET_ID = '1LqWPM0-gp3tpSnhnOrcngP3Y0xa5YoBHJVmlqdjsFZM';
const url = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/export?format=csv';
console.log('URL de la hoja:', url);
console.log('Verificando acceso...');

fetch(url).then(res => {
  console.log('Status:', res.status);
  if (res.status === 200) {
    console.log('✅ ¡EXITO! La hoja está compartida públicamente.');
    return res.text();
  } else {
    console.log('❌ ERROR: La hoja NO está compartida públicamente.');
    console.log('Sigue estos pasos:');
    console.log('1. Abre la hoja en Google Sheets');
    console.log('2. Haz clic en \"Compartir\"');
    console.log('3. Cambia los permisos a \"Cualquier persona con el enlace puede ver\"');
    console.log('4. Copia el enlace y verifica que funcione');
    return 'ERROR';
  }
}).then(text => {
  if (text !== 'ERROR' && text.length > 0) {
    const lines = text.split('\n').filter(line => line.trim());
    console.log('📊 Datos encontrados:');
    console.log('- Filas totales:', lines.length);
    if (lines.length > 0) {
      console.log('- Primera fila (encabezados):', lines[0]);
    }
    if (lines.length > 1) {
      console.log('- Segunda fila (primer producto):', lines[1]);
    }
    console.log('✅ Los productos deberían aparecer en la página web.');
  }
}).catch(err => {
  console.error('❌ Error de conexión:', err.message);
  console.log('Verifica tu conexión a internet.');
});
"

echo.
echo Presiona cualquier tecla para continuar...
pause > nul