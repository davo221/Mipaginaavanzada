const temaBtn = document.getElementById("temaBtn");
temaBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const form = document.querySelector(".contacto form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que la página se recargue
    alert("¡Gracias, David García, tu correo se ha enviado a 22708@virtual.utsc.edu.mx!");
    form.reset(); // Limpia los campos del formulario
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const nombre = form.querySelector('input[type="text"]').value.trim();
    const correo = form.querySelector('input[type="email"]').value.trim();

    if (nombre && correo) {
        alert(`¡Gracias ${nombre}! Tu correo (${correo}) ha sido enviado con éxito.`);
        form.reset();
    } else {
        alert("Por favor, completa todos los campos antes de enviar.");
    }
});
