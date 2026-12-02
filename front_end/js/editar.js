const form = document.getElementById('form-plano');
const message = document.getElementById('mensagem');

const usuario = JSON.parse(localStorage.getItem("usuario"));
const pessoa = JSON.parse(localStorage.getItem("pessoa"));
if (!usuario || !pessoa || usuario.tipo != "doutor") {
    window.location.href = "index.html";
}

document.getElementById('subtitulo').textContent = "Plano de " + pessoa.nome;

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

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

async function carregarPlano() {
    try {
        const response = await fetch("http://localhost:3000/planos/" + id + "?doutorId=" + usuario.id);
        const plano = await response.json();
        if (!response.ok) throw new Error(plano.message);

        document.getElementById('titulo').value = plano.titulo;
        let texto = "";
        for (const item of plano.itens) {
            texto = texto + item.descricao + "\n";
        }
        document.getElementById('itens').value = texto;
        message.textContent = "";

    } catch (error) {
        message.textContent = "Nao foi possivel carregar o plano! " + error.message;
    }
}

async function editarPlano(event) {
    event.preventDefault();

    const plano = {
        doutorId: usuario.id,
        titulo: document.getElementById('titulo').value,
        itens: lerItens()
    };

    try {
        const response = await fetch("http://localhost:3000/planos/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plano)
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        window.location.href = "planos.html";

    } catch (error) {
        message.textContent = "Nao foi possivel salvar as alteracoes! " + error.message;
    }
}

form.addEventListener("submit", editarPlano);
carregarPlano();
