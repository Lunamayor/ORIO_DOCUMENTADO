document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    // Crear la ventana flotante (Toast)
    const aviso = document.createElement("div");
    aviso.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #112250;
            color: white;
            padding: 15px 30px;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            border-bottom: 4px solid #E0C58F;
            z-index: 1000;
            font-family: sans-serif;
            animation: slideDown 0.5s ease-out;
        ">
            ✅ Formulario de <strong>O.R.I.O.</strong> enviado correctamente
        </div>
    `;

    document.body.appendChild(aviso);

    // Animación de entrada simple
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes slideDown {
            from { top: -100px; opacity: 0; }
            to { top: 20px; opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Eliminar el aviso después de 3 segundos
    setTimeout(() => {
        aviso.remove();
    }, 3000);
});