// 1. Selección de elementos (CORREGIDO EL ID DEL FORM)
const formRegistro = document.getElementById('form-registro'); // Antes decía 'formulario'
const paso1 = document.getElementById('seccion-paso1');
const paso2 = document.getElementById('seccion-paso2');
const btnAtras = document.getElementById('atras');
const mainContainer = document.querySelector('.container');

// 2. Función para pasar al Paso 2
if (formRegistro) {
    formRegistro.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // 1. CAPTURAMOS LOS VALORES
        const email = document.getElementById('f-email').value;
        const empresa = document.getElementById('f-empresa').value;
        const pais = document.getElementById('f-pais').value;
        const nombre = document.getElementById('f-nombre').value;
        const apellidos = document.getElementById('f-apellidos').value;
        const tel = document.getElementById('f-tel').value;
        const direccion = document.getElementById('f-dir').value;
        const ciudad = document.getElementById('f-ciudad').value;
        const cp = document.getElementById('f-cp').value;

        // 2. LOS PASAMOS AL RESUMEN
        document.getElementById('r-email').innerText = email;
        document.getElementById('r-empresa').innerText = empresa;
        // Corregido: r-pais aparece dos veces en tu HTML, esto llenará ambos
        const spansPais = document.querySelectorAll('#r-pais');
        spansPais.forEach(span => span.innerText = pais);
        
        document.getElementById('r-nombre').innerText = nombre;
        document.getElementById('r-apellidos').innerText = apellidos;
        document.getElementById('r-tel').innerText = tel;
        document.getElementById('r-dir').innerText = direccion;
        document.getElementById('r-cp').innerText = cp;
        document.getElementById('r-ciudad').innerText = ciudad;

        // 3. EFECTO VISUAL (Desaparece uno, aparece el otro)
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
        mainContainer.style.maxWidth = '600px';
    });
}

// 4. Función para cambiar entre Tarjeta, Nequi y Bancolombia
function cambiarFormulario(tipo) {
    const contenedor = document.getElementById('dinamico-pago');
    const tituloCard = document.querySelector('#card-preguntas h2');

    if (tipo === 'nequi') {
        tituloCard.innerText = "2. Pagar con Nequi";
        contenedor.innerHTML = `
            <label>Número de celular</label>
            <input type="text" placeholder="xxx xxx xxxx" id="pago-nequi">
            <p style="font-size:12px; color:gray; margin-top:5px;">Recibirás una notificación en tu celular.</p>
            <button type="button" class="btn-comprar" onclick="mostrarMensajeExito()" style="background:#E53935;">Pagar con Nequi</button>
        `;
    } else if (tipo === 'tarjeta') {
        tituloCard.innerText = "2. Información de Tarjeta";
        contenedor.innerHTML = `
            <label>💳 Número de tarjeta</label>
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
            <button type="button" class="btn-comprar" onclick="mostrarMensajeExito()">Comprar ahora</button>
        `;
        aplicarMascaraTarjeta();
    } else if (tipo === 'bancolombia') {
        tituloCard.innerText = "2. Transferencia Bancolombia";
        contenedor.innerHTML = `
            <label>Usuario o Documento</label>
            <input type="text" placeholder="Ingresa tu usuario">
            <button type="button" class="btn-comprar" onclick="mostrarMensajeExito()" style="background:#00a88e;">Ir a Bancolombia</button>
        `;
    }
}

// 5. Máscara de tarjeta y Mensaje de éxito (Tus funciones originales están perfectas)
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

document.addEventListener('DOMContentLoaded', aplicarMascaraTarjeta);

function mostrarMensajeExito() {
    const cartel = document.createElement('div');
    cartel.style.position = 'fixed';
    cartel.style.top = '50%';
    cartel.style.left = '50%';
    cartel.style.transform = 'translate(-50%, -50%)';
    cartel.style.backgroundColor = '#112250'; 
    cartel.style.color = 'white';
    cartel.style.padding = '30px';
    cartel.style.borderRadius = '12px';
    cartel.style.border = '2px solid #E0C58F';
    cartel.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    cartel.style.zIndex = '1000';
    cartel.style.textAlign = 'center';
    
    cartel.innerHTML = `
        <h3 style="margin-top:0;">¡Éxito! 🎉</h3>
        <p>Tus respuestas se han guardado correctamente en O.R.I.O.</p>
        <button id="cerrarMensaje" style="background:#E0C58F; color:#112250; margin-top:10px; padding:10px 20px; width:auto; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">Aceptar</button>
    `;

    document.body.appendChild(cartel);
    document.getElementById('cerrarMensaje').onclick = () => cartel.remove();
}