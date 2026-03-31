document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const chatFlow = document.getElementById('chat-flow');
    const welcome = document.getElementById('welcome');

    // Habilitar/Deshabilitar botón
    input.addEventListener('input', () => {
        sendBtn.disabled = !input.value.trim();
        input.style.height = 'auto';
        input.style.height = input.scrollHeight + 'px';
    });

    // Función para enviar
    const sendMessage = () => {
        const text = input.value.trim();
        if (!text) return;

        if (welcome) welcome.remove();

        // 1. Crear mensaje del usuario
        addMessage(text, 'user');
        input.value = '';
        input.style.height = 'auto';
        sendBtn.disabled = true;

        // 2. Simular respuesta de la IA (después de 1 segundo)
        setTimeout(() => {
            addMessage("¡Conexión exitosa! Draco está recibiendo tus mensajes en modo prueba. El siguiente paso es conectar la IA real.", 'bot');
        }, 1000);
    };

    const addMessage = (text, type) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${type}`;
        msgDiv.innerText = text;
        chatFlow.appendChild(msgDiv);
        chatFlow.scrollTop = chatFlow.scrollHeight;
    };

    sendBtn.onclick = sendMessage;

    // Enviar con Enter (pero no con Shift+Enter)
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
});