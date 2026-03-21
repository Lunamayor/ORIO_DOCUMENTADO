document.getElementById("formulario-facturacion").addEventListener("submit", function(e) {
    e.preventDefault();

    // Crear la notificación elegante
    const toast = document.createElement("div");
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #112250;
        color: white;
        padding: 16px 32px;
        border-radius: 10px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        border-left: 6px solid #E0C58F;
        z-index: 9999;
        font-family: 'Segoe UI', sans-serif;
        font-weight: 500;
        animation: slideIn 0.5s ease-out;
    `;
    
    toast.innerHTML = "🚀 ¡Información de facturación guardada correctamente!";
    document.body.appendChild(toast);

    // Animación de entrada
    const anim = document.createElement("style");
    anim.innerHTML = `
        @keyframes slideIn {
            from { top: -100px; opacity: 0; }
            to { top: 20px; opacity: 1; }
        }
    `;
    document.head.appendChild(anim);

    // Desaparece después de 3.5 segundos
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.5s";
        setTimeout(() => toast.remove(), 500);
    }, 3500);
});