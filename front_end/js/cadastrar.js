const form = document.getElementById('form-plano');
const message = document.getElementById('mensagem');

const usuario = JSON.parse(localStorage.getItem("usuario"));
const pessoa = JSON.parse(localStorage.getItem("pessoa"));
if (!usuario || !pessoa || usuario.tipo != "doutor") {
    window.location.href = "index.html";
}

document.getElementById('subtitulo').textContent = "Plano para " + pessoa.nome;

function lerItens() {
    const linhas = document.getElementById('itens').value.split("\n");
    const itens = [];
    for (const linha of linhas) {
        if (linha.trim() != "") {
            itens.push(linha.trim());
        }
    }
    return itens;
}

async function cadastrarPlano(event) {
    event.preventDefault();

    const plano = {
        doutorId: usuario.id,
        pacienteId: pessoa.id,
        titulo: document.getElementById('titulo').value,
        itens: lerItens()
    };

    try {
        const response = await fetch("http://localhost:3000/planos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plano)
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        window.location.href = "planos.html";

    } catch (error) {
        message.textContent = "Nao foi possivel cadastrar o plano! Verifique o servidor!";
    }
}

form.addEventListener("submit", cadastrarPlano);
