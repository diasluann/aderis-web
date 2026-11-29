const form = document.getElementById('form-plano');
const message = document.getElementById('mensagem');

const usuario = JSON.parse(localStorage.getItem("usuario"));
const pessoa = JSON.parse(localStorage.getItem("pessoa"));
if (!usuario || !pessoa || usuario.tipo != "doutor") {
    window.location.href = "index.html";
}

document.getElementById('subtitulo').textContent = "Plano de " + pessoa.nome;

// pegando o id do plano que veio na url (editar.html?id=1)
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// transforma o texto (um item por linha) em uma lista, pulando linhas vazias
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

// funcao para buscar o plano e preencher o formulario
async function carregarPlano() {
    try {
        // manda o doutorId junto: a API so devolve se o plano for desse doutor
        const response = await fetch("http://localhost:3000/planos/" + id + "?doutorId=" + usuario.id);
        const plano = await response.json();
        if (!response.ok) throw new Error(plano.message);

        document.getElementById('titulo').value = plano.titulo;
        // colocando um item por linha no campo de texto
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

// funcao chamada quando o usuario clica em salvar
async function editarPlano(event) {
    event.preventDefault();

    const plano = {
        doutorId: usuario.id,
        titulo: document.getElementById('titulo').value,
        itens: lerItens()
    };

    // mandando as alteracoes para a API com o PUT
    try {
        const response = await fetch("http://localhost:3000/planos/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plano)
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        // deu certo, volta para a lista!!!
        window.location.href = "planos.html";

    } catch (error) {
        message.textContent = "Nao foi possivel salvar as alteracoes! " + error.message;
    }
}

form.addEventListener("submit", editarPlano);
// chama essa funcao!
carregarPlano();
