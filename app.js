let tarefas = [];
let proximoId = 1;

function adicionarTarefa() {

    let titulo = document.getElementById("inputTitulo").value.trim();
    let categoria = document.getElementById("inputCategoria").value.trim();
    let descricao = document.getElementById("inputDescricao").value.trim();

    if (!titulo || !categoria || !descricao) {
        alert("Preencha todos os campos!");
        return;
    }

    tarefas.push({
        id: proximoId,
        titulo: titulo,
        categoria: categoria,
        descricao: descricao,
        concluida: false,
        editando: false
    });

    proximoId++;

    document.getElementById("inputTitulo").value = "";
    document.getElementById("inputCategoria").value = "";
    document.getElementById("inputDescricao").value = "";

    renderizar();
}

function concluir(id) {

    for (let i = 0; i < tarefas.length; i++) {

        if (tarefas[i].id === id) {

            if (tarefas[i].concluida === true) {
                tarefas[i].concluida = false;
            } else {
                tarefas[i].concluida = true;
            }

            break;
        }
    }

    renderizar();
}

function excluir(id) {

    let novaLista = [];

    for (let i = 0; i < tarefas.length; i++) {

        if (tarefas[i].id !== id) {
            novaLista.push(tarefas[i]);
        }

    }

    tarefas = novaLista;

    renderizar();
}

function ativarEdicao(id) {

    for (let i = 0; i < tarefas.length; i++) {

        if (tarefas[i].id === id) {
            tarefas[i].editando = true;
            break;
        }

    }

    renderizar();
}

function salvar(id) {

    for (let i = 0; i < tarefas.length; i++) {

        if (tarefas[i].id === id) {

            let novoTitulo = document.getElementById("editTitulo" + id).value.trim();
            let novaCategoria = document.getElementById("editCategoria" + id).value.trim();
            let novaDescricao = document.getElementById("editDescricao" + id).value.trim();

            if (novoTitulo !== "") {
                tarefas[i].titulo = novoTitulo;
            }

            if (novaCategoria !== "") {
                tarefas[i].categoria = novaCategoria;
            }

            if (novaDescricao !== "") {
                tarefas[i].descricao = novaDescricao;
            }

            tarefas[i].editando = false;

            break;
        }

    }

    renderizar();
}

function renderizar() {

    let lista = document.getElementById("listaTarefas");
    let mensagem = document.getElementById("mensagemVazia");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        mensagem.style.display = "block";
        return;
    }

    mensagem.style.display = "none";

    for (let i = 0; i < tarefas.length; i++) {

        let t = tarefas[i];

        let div = document.createElement("div");
        div.classList.add("tarefa");

        if (t.concluida) {
            div.classList.add("concluida");
        }

        if (t.editando) {
            div.innerHTML = `
                <div class="mb-2">
                    <label>Título</label>
                    <input class="form-control" id="editTitulo${t.id}" value="${t.titulo}">
                </div>

                <div class="mb-2">
                    <label>Categoria</label>
                    <input class="form-control" id="editCategoria${t.id}" value="${t.categoria}">
                </div>

                <div class="mb-2">
                    <label>Descrição</label>
                    <input class="form-control" id="editDescricao${t.id}" value="${t.descricao}">
                </div>

                <button class="btn btn-success" onclick="salvar(${t.id})">
                    Salvar
                </button>
            `;
        } else {
            div.innerHTML = `
                <div class="linha">
                    <input type="checkbox"
                    ${t.concluida ? "checked" : ""}
                    onchange="concluir(${t.id})">

                    <h4 class="${t.concluida ? "riscado" : ""}">
                        ${t.titulo}
                    </h4>
                </div>

                <p><strong>Categoria:</strong> ${t.categoria}</p>

                <p>${t.descricao}</p>

                <div class="acoes">
                    <button class="btn btn-warning"
                    onclick="ativarEdicao(${t.id})">
                        Editar
                    </button>

                    <button class="btn btn-danger"
                    onclick="excluir(${t.id})">
                        Excluir
                    </button>
                </div>
            `;
        }
        lista.appendChild(div);
    }
}
