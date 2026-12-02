const form = document.getElementById('form-login');
const message = document.getElementById('mensagem');

async function fazerLogin(event) {
    event.preventDefault();

    const dados = {
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value
    };

    try {
        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resposta = await response.json();
        if (!response.ok) {
            message.textContent = resposta.message;
            return;
        }

        localStorage.setItem("usuario", JSON.stringify(resposta));
        window.location.href = "inicio.html";

    } catch (error) {
        message.textContent = "Nao foi possivel entrar! Verifique o servidor!";
    }
}

form.addEventListener("submit", fazerLogin);
