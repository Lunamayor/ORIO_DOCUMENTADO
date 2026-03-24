// 1. Esta función se activa al dar clic en "Seleccionar"
function abrirPago(metodo) {
    // Escondemos los 4 cuadros
    document.getElementById('escena-seleccion').style.display = 'none';
    // Mostramos las dos tarjetas verticales
    document.getElementById('escena-detalle').style.display = 'flex';
    
    // Llamamos a la función que pone las preguntas
    actualizarPreguntas(metodo);
}

// 2. Esta función cambia las preguntas según el nombre del método
function actualizarPreguntas(metodo) {
    const contenedor = document.getElementById('preguntas-dinamicas');
    
    if (metodo === 'nequi') {
        contenedor.innerHTML = `
            <h2>Pagar con Nequi</h2>
            <label>Número de celular vinculado*</label>
            <input type="text" placeholder="300 000 0000">
            <button style="width:100%; padding:15px; background:#112250; color:white; border:none; border-radius:8px;">Pagar con Nequi</button>
        `;
    } 
    else if (metodo === 'paypal') {
        contenedor.innerHTML = `
            <h2>Pagar con PayPal</h2>
            <label>Correo electrónico de PayPal*</label>
            <input type="email" placeholder="ejemplo@correo.com">
            <button style="width:100%; padding:15px; background:#0070ba; color:white; border:none; border-radius:8px;">Ir a PayPal</button>
        `;
    }
    // Puedes seguir con Bancolombia y Efecty...
}

// 3. Función para volver a los 4 cuadros
function volverAtras() {
    document.getElementById('escena-detalle').style.display = 'none';
    document.getElementById('escena-seleccion').style.display = 'grid';
}