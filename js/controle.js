
const input = document.getElementById("tarefaInput");
const botaoAdicionar = document.getElementById("adicionarBtn");
const areaLista = document.getElementById("areaLista");

// Adicionar tarefa
function adicionarTarefa() {

    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    // Criar elemento da tarefa
    const item = document.createElement("div");
    item.classList.add("item");

    // Criar ícone
    const icone = document.createElement("div");
    icone.classList.add("item-icone");
    icone.textContent = "○";

    // Criar nome
    const nome = document.createElement("div");
    nome.classList.add("item-nome");
    nome.textContent = texto;

    // Criar botão
    const botaoArea = document.createElement("div");
    botaoArea.classList.add("item-botao");

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    // Marcar tarefa como concluída
    icone.addEventListener("click", function() {

        item.classList.toggle("concluida");

        if (item.classList.contains("concluida")) {
            icone.textContent = "✓";
        } else {
            icone.textContent = "○";
        }

    });

    // Excluir tarefa
    botaoExcluir.addEventListener("click", function() {
        item.remove();
    });

    // Organizar elementos
    botaoArea.appendChild(botaoExcluir);

    item.appendChild(icone);
    item.appendChild(nome);
    item.appendChild(botaoArea);

    areaLista.appendChild(item);

    // Limpar campo
    input.value = "";
    input.focus();

}

// Evento do botão
botaoAdicionar.addEventListener("click", adicionarTarefa);

// Adicionar pressionando Enter
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        adicionarTarefa();
    }

});
