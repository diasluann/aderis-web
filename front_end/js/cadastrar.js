const form = document.getElementById('form-plano');
const message = document.getElementById('mensagem');

// o doutor logado cria o plano para o paciente escolhido
const usuario = JSON.parse(localStorage.getItem("usuario"));
const pessoa = JSON.parse(localStorage.getItem("pessoa"));
if (!usuario || !pessoa || usuario.tipo != "doutor") {
    window.location.href = "index.html";
}

document.getElementById('subtitulo').textContent = "Plano para " + pessoa.nome;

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

// funcao chamada quando o usuario clica em salvar
async function cadastrarPlano(event) {
    // nao deixa a pagina recarregar
    event.preventDefault();

    const plano = {
        doutorId: usuario.id,
        pacienteId: pessoa.id,
        titulo: document.getElementById('titulo').value,
        itens: lerItens()
    };

    // tentar mandar o plano para a API:
    try {
        const response = await fetch("http://localhost:3000/planos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plano)
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        // deu certo, volta para a lista!!!
        window.location.href = "planos.html";

    } catch (error) {
        message.textContent = "Nao foi possivel cadastrar o plano! Verifique o servidor!";
    }
}

form.addEventListener("submit", cadastrarPlano);
