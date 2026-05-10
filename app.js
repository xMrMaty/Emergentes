// Función para enviar mensajes al bot
function sendMessage() {
    const input = document.getElementById('userInput');
    const messageText = input.value.trim();

    if (messageText !== "") {
        const chatContainer = document.querySelector('.chat-container');
        
        // 1. Mostrar el mensaje del estudiante en la pantalla
        chatContainer.innerHTML += `
            <div class="message user-msg">
                <p>${messageText}</p>
            </div>
        `;
        
        // 2. Limpiar la caja de texto
        input.value = "";
        
        // 3. Hacer scroll hacia abajo automáticamente
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // 4. Console log para verificar que estamos capturando bien el texto
        console.log("Mensaje capturado, listo para enviar a Python:", messageText);
    }
}

// Permitir enviar con la tecla Enter si estamos en la vista del chat
const chatInput = document.getElementById("userInput");
if (chatInput) {
    chatInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault(); // Evita que la página haga cosas raras
            sendMessage();
        }
    });
}