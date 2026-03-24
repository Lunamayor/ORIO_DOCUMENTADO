// 1. Selección de elementos
const formRegistro = document.getElementById('formulario');
const paso1 = document.getElementById('seccion-paso1');
const paso2 = document.getElementById('seccion-paso2');
const btnAtras = document.getElementById('atras');
const mainContainer = document.querySelector('.container');

// 2. Función para pasar al Paso 2
if (formRegistro) {
    formRegistro.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // 1. CAPTURAMOS TODO EL FORMULARIO
        // Sacamos los valores de los inputs del Paso 1
        const email = document.getElementById('f-email').value;
        const nombre = document.getElementById('f-nombre').value;
        const apellidos = document.getElementById('f-apellidos').value;
        const pais = document.getElementById('f-pais').value;
        const direccion = document.getElementById('f-dir').value;
        const ciudad = document.getElementById('f-ciudad').value;
        const cp = document.getElementById('f-cp').value;

        // 2. LOS PASAMOS AL RESUMEN DEL PASO 2
        // Buscamos los SPAN que creamos en el HTML y les ponemos el texto
        document.getElementById('r-email').innerText = email;
        document.getElementById('r-nombre').innerText = nombre;
        document.getElementById('r-apellidos').innerText = apellidos;
        document.getElementById('r-pais').innerText = pais;
        document.getElementById('r-dir').innerText = direccion;
        document.getElementById('r-cp').innerText = cp;
        document.getElementById('r-ciudad').innerText = ciudad;

        // 3. EFECTO VISUAL
        paso1.style.display = 'none';
        paso2.style.display = 'block';
        mainContainer.style.maxWidth = '900px';

        window.scrollTo(0, 0); 
    });
}

// 3. Función para volver atrás a editar
if (btnAtras) {
    btnAtras.addEventListener('click', function(e) {
        e.preventDefault();
        paso2.style.display = 'none';
        paso1.style.display = 'block';
        
        // Volvemos el contenedor al ancho original (flaquito)
        mainContainer.style.maxWidth = '600px';
    });
}

// 4. Función para cambiar entre Tarjeta, Nequi y Bancolombia
function cambiarFormulario(tipo) {
    const contenedor = document.getElementById('dinamico-pago');
    const tituloCard = document.querySelector('#card-preguntas h2');

    if (tipo === 'nequi') {
        tituloCard.innerText = "2. Pagar Número";
        contenedor.innerHTML = `
            <label>Número de celular</label>
            <input type="text" placeholder="xxx xxx xxxx" id="pago-nequi">
            <p style="font-size:12px; color:gray; margin-top:5px;">Recibirás una notificación en tu celular.</p>
            <button type="button" class="btn-comprar" style="background:#E53935;">Pagar con Nequi</button>
        `;
    } else if (tipo === 'tarjeta') {
        tituloCard.innerText = "2. Información de Tarjeta";
        contenedor.innerHTML = `
            <label>Número de tarjeta</label>
            <input type="text" id="input-tarjeta" placeholder="0000 0000 0000 0000">
            <div class="row" style="display:flex; gap:10px;">
                <div style="flex:1">
                    <label>Expiración</label>
                    <input type="text" placeholder="MM/AA">
                </div>
                <div style="flex:1">
                    <label>CVV</label>
                    <input type="text" placeholder="123">
                </div>
            </div>
            <button type="button" class="btn-comprar">Comprar ahora</button>
        `;
        // Reactivamos la máscara de espacios para la tarjeta
        aplicarMascaraTarjeta();
    } else if (tipo === 'bancolombia') {
        tituloCard.innerText = "2. Transferencia Bancolombia";
        contenedor.innerHTML = `
            <label>Usuario o Documento</label>
            <input type="text" placeholder="Ingresa tu usuario">
            <button type="button" class="btn-comprar" style="background:#00a88e;">Ir a Bancolombia</button>
        `;
    }
}

// 5. Truco para los espacios automáticos en la tarjeta
function aplicarMascaraTarjeta() {
    const inputTarjeta = document.getElementById('input-tarjeta');
    if (inputTarjeta) {
        inputTarjeta.addEventListener('input', function (e) {
            let valor = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let valorAcortado = valor.substring(0, 16);
            let grupos = valorAcortado.match(/.{1,4}/g);
            e.target.value = grupos ? grupos.join(' ') : valorAcortado;
        });
    }
}

// Lo ejecutamos la primera vez por si el default es tarjeta
document.addEventListener('DOMContentLoaded', aplicarMascaraTarjeta);


function mostrarMensajeExito() {
    // Creamos un div con JS
    const cartel = document.createElement('div');
    
    // Le damos estilo directamente para no enredarnos con el CSS
    cartel.style.position = 'fixed';
    cartel.style.top = '50%';
    cartel.style.left = '50%';
    cartel.style.transform = 'translate(-50%, -50%)';
    cartel.style.backgroundColor = '#112250'; // Tu color Royal
    cartel.style.color = 'white';
    cartel.style.padding = '30px';
    cartel.style.borderRadius = '12px';
    cartel.style.border = '2px solid #E0C58F'; // Tu color Gold
    cartel.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    cartel.style.zIndex = '1000';
    cartel.style.textAlign = 'center';
    
    cartel.innerHTML = `
        <h3 style="margin-top:0;">¡Éxito! 🎉</h3>
        <p>Tus respuestas se han guardado correctamente en O.R.I.O.</p>
        <button id="cerrarMensaje" style="background:#E0C58F; color:#112250; margin-top:10px; padding:10px 20px; width:auto;">Aceptar</button>
    `;

    document.body.appendChild(cartel);

    // Función para quitar el cartel al hacer clic
    document.getElementById('cerrarMensaje').onclick = function() {
        cartel.remove();
    };
}



