const form = document.getElementById('form-login');
const message = document.getElementById('mensagem');

// funcao chamada quando o usuario clica em entrar
async function fazerLogin(event) {
    // nao deixa a pagina recarregar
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

        // guarda o usuario logado no navegador para as outras paginas usarem
        localStorage.setItem("usuario", JSON.stringify(resposta));
        window.location.href = "inicio.html";

    } catch (error) {
        message.textContent = "Nao foi possivel entrar! Verifique o servidor!";
    }
}

form.addEventListener("submit", fazerLogin);
