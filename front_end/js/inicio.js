const lista = document.getElementById('pessoas');
const modelo = document.getElementById('modelo-pessoa');
const message = document.getElementById('mensagem');

// pegando o usuario que fez login (se nao tiver, volta pro login)
const usuario = JSON.parse(localStorage.getItem("usuario"));
if (!usuario) {
    window.location.href = "index.html";
}

const ehDoutor = usuario.tipo == "doutor";

document.getElementById('ola').textContent = "Olá, " + usuario.nome;
if (ehDoutor) {
    document.getElementById('subtitulo').textContent = "Meus pacientes";
} else {
    document.getElementById('subtitulo').textContent = "Meus doutores";
}

// botao sair: apaga o usuario guardado
document.getElementById('sair').addEventListener("click", function () {
    localStorage.clear();
});

// funcao para buscar os pacientes (se for doutor) ou os doutores (se for paciente)
async function listarPessoas() {
    let url;
    if (ehDoutor) {
        url = "http://localhost:3000/doutores/" + usuario.id + "/pacientes";
    } else {
        url = "http://localhost:3000/pacientes/" + usuario.id + "/doutores";
    }

    try {
        const response = await fetch(url);
        const pessoas = await response.json();
        if (!response.ok) throw new Error(pessoas.message);
        message.textContent = "";
        if (pessoas.length == 0) {
            message.textContent = "Nenhum vínculo encontrado.";
        }

        for (let i = 0; i < pessoas.length; i++) {
            const pessoa = pessoas[i];
            const cartao = modelo.content.cloneNode(true);

            cartao.querySelector("h2").textContent = pessoa.nome;
            if (ehDoutor) {
                cartao.querySelector("span").textContent = "Paciente";
            } else {
                cartao.querySelector("span").textContent = pessoa.especialidade;
            }

            // ao clicar, guarda a pessoa escolhida e abre os planos
            const link = cartao.querySelector("a");
            link.href = "planos.html";
            link.addEventListener("click", function () {
                localStorage.setItem("pessoa", JSON.stringify(pessoa));
            });

            lista.appendChild(cartao);
        }

    } catch (error) {
        message.textContent = "Nao foi possivel carregar a lista! Verifique o servidor!";
    }
}
// chama essa funcao!
listarPessoas();
