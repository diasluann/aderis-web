const lista = document.getElementById('planos');
const modelo = document.getElementById('modelo-plano');
const message = document.getElementById('mensagem');

const usuario = JSON.parse(localStorage.getItem("usuario"));
const pessoa = JSON.parse(localStorage.getItem("pessoa"));
if (!usuario || !pessoa) {
    window.location.href = "index.html";
}

const ehDoutor = usuario.tipo == "doutor";

let doutorId;
let pacienteId;
if (ehDoutor) {
    doutorId = usuario.id;
    pacienteId = pessoa.id;
} else {
    doutorId = pessoa.id;
    pacienteId = usuario.id;
}

document.getElementById('titulo').textContent = pessoa.nome;
if (ehDoutor) {
    document.getElementById('subtitulo').textContent = "Planos do paciente";
    document.getElementById('botao-novo').classList.remove("d-none");
} else {
    document.getElementById('subtitulo').textContent = pessoa.especialidade;
}

document.getElementById('sair').addEventListener("click", function () {
    localStorage.clear();
});

async function listarPlanos() {
    lista.innerHTML = "";

    try {
        const response = await fetch("http://localhost:3000/planos?doutorId=" + doutorId + "&pacienteId=" + pacienteId);
        const planos = await response.json();
        if (!response.ok) throw new Error(planos.message);
        message.textContent = "";
        if (planos.length == 0) {
            message.textContent = "Nenhum plano ainda.";
        }

        for (let i = 0; i < planos.length; i++) {
            const plano = planos[i];
            const cartao = modelo.content.cloneNode(true);

            cartao.querySelector("h2").textContent = plano.titulo;

            let feitos = 0;
            for (const item of plano.itens) {
                if (item.feito == 1) {
                    feitos = feitos + 1;
                }
            }
            const porcentagem = Math.round(feitos * 100 / plano.itens.length);
            cartao.querySelector(".progresso").textContent = feitos + " de " + plano.itens.length + " feitos";
            cartao.querySelector(".progress-bar").style.width = porcentagem + "%";

            const listaItens = cartao.querySelector(".itens");
            for (const item of plano.itens) {
                listaItens.appendChild(criarItem(plano, item));
            }

            if (ehDoutor) {
                cartao.querySelector(".editar").href = "editar.html?id=" + plano.id;
                cartao.querySelector(".excluir").addEventListener("click", function () {
                    excluirPlano(plano);
                });
            } else {
                cartao.querySelector(".acoes").remove();
            }

            lista.appendChild(cartao);
        }

    } catch (error) {
        message.textContent = "Nao foi possivel listar os planos! Verifique o servidor!";
    }
}

function criarItem(plano, item) {
    const linha = document.createElement("li");
    linha.className = "form-check mb-1";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input";
    checkbox.id = "item-" + item.id;
    checkbox.checked = item.feito == 1;

    const texto = document.createElement("label");
    texto.className = "form-check-label";
    texto.htmlFor = checkbox.id;
    texto.textContent = item.descricao;
    if (item.feito == 1) {
        texto.classList.add("feito");
    }

    if (ehDoutor) {
        checkbox.disabled = true;
    } else {
        checkbox.addEventListener("change", function () {
            marcarItem(plano.id, item.id, checkbox.checked);
        });
    }

    linha.appendChild(checkbox);
    linha.appendChild(texto);
    return linha;
}

async function marcarItem(planoId, itemId, marcado) {
    let feito = 0;
    if (marcado) {
        feito = 1;
    }

    try {
        const response = await fetch("http://localhost:3000/planos/" + planoId + "/itens/" + itemId, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pacienteId: pacienteId, feito: feito })
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        listarPlanos();

    } catch (error) {
        message.textContent = "Nao foi possivel marcar o item! Verifique o servidor!";
    }
}

async function excluirPlano(plano) {
    try {
        const response = await fetch("http://localhost:3000/planos/" + plano.id + "?doutorId=" + doutorId, {
            method: "DELETE"
        });
        const resposta = await response.json();
        if (!response.ok) throw new Error(resposta.message);

        listarPlanos();

    } catch (error) {
        message.textContent = "Nao foi possivel excluir o plano! Verifique o servidor!";
    }
}

listarPlanos();
