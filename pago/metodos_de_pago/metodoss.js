// 1. Pasar de Planes a los 4 cuadros
function irAMetodos() {
    document.getElementById('paso-planes').style.display = 'none';
    document.getElementById('paso-metodos').style.display = 'grid';
}
// 2. Pasar de los 4 cuadros al Formulario Final

function irAFormulario(banco) {
    document.getElementById('paso-metodos').style.display = 'none';
    document.getElementById('paso-final').style.display = 'flex';
    cambiarPreguntas(banco); // Carga las preguntas del banco elegido
}

// 3. LA MAGIA: Cambiar las preguntas dinámicamente

function cambiarPreguntas(banco) {
    const contenedor = document.getElementById('preguntas-dinamicas');

    if (banco === 'nequi') {
        contenedor.innerHTML = `
            <h2>Información de Nequi</h2>
            <p>Escribe tu número de celular para recibir el push.</p>
            <input type="text" placeholder="Número de teléfono (3xx...)">
            <button class="boton-pago">Pagar con Nequi</button>

        `;

    } else if (banco === 'bancolombia') {

        contenedor.innerHTML = `
            <h2>Información de Tarjeta</h2>
            <p>Ingresa los datos de tu tarjeta Bancolombia.</p>
            <input type="text" placeholder="0000 0000 0000 0000">
            <div style="display:flex; gap:10px;">
                <input type="text" placeholder="MM/AA">
                <input type="text" placeholder="CVV">
            </div>
            <button class="boton-pago">Comprar</button>
        `;
    }
}

function volverAPasos() {
    document.getElementById('paso-final').style.display = 'none';
    document.getElementById('paso-metodos').style.display = 'grid';

}

// 1. Función para cuando eligen una tarjeta grande (Nequi, PayPal, etc.)

function abrirPago(metodo) {
    // Usamos ../ para salir de la carpeta 'metodos_pago' 
    // y luego entramos a 'formulario1/form1.html'
    window.location.href = "../formulario1/form1.html?metodo=" + metodo;
}

// 2. Función que dibuja el formulario dinámico
function mostrarFormularioPago(metodo) {
    const contenedor = document.getElementById('formulario-dinamico');
    let contenidoHTML = "";
    if (metodo === 'nequi') {

        contenidoHTML = `
            <h3>Pagar con Nequi</h3>
            <label>Número de Celular</label>
            <input type="text" placeholder="300 000 0000">
            <button class="boton-pago">Continuar con Nequi</button>
        `;

    } else if (metodo === 'paypal') {

        contenidoHTML = `
            <h3>Pagar con PayPal</h3>
            <p>Serás redirigido a la plataforma segura de PayPal.</p>
            <button class="boton-pago" style="background:#0070ba;">Ir a PayPal</button>
        `;

    } else if (metodo === 'bancolombia') {
        contenidoHTML = `
            <h3>Transferencia Bancolombia</h3>
            <label>Usuario / Documento</label>
            <input type="text" placeholder="Tu usuario">
            <button class="boton-pago" style="background:#fd0;">Continuar</button>
        `;

    } else if (metodo === 'tarjeta') {
        contenidoHTML = `
            <h3>Tarjeta de Crédito/Débito</h3>
            <label>Número de tarjeta</label>
            <input type="text" placeholder="0000 0000 0000 0000">
            <div style="display:flex; gap:10px;">
                <input type="text" placeholder="MM/AA">
                <input type="text" placeholder="CVV">
            </div>
            <button class="boton-pago">Pagar ahora</button>
        `;
    }
    contenedor.innerHTML = contenidoHTML;
}

// 3. Función para los botones de los planes (si los usas)
function irAFacturacion(plan) {
    // Ocultamos la sección de planes
    document.getElementById('seccion-planes').style.display = 'none';
   
    // Mostramos las tarjetas de pago grandes
    document.querySelector('.contenedor-pagos').style.display = 'flex';

}