const modal = document.getElementById("modal");
const btnNovaTarefa = document.getElementById("nova-tarefa");
const spanClose = document.querySelector(".close");
const form = document.getElementById("task-form");

let editIndex = null;

btnNovaTarefa.addEventListener("click", () => {
  editIndex = null;
  form.reset();
  modal.querySelector("h2").textContent = "Criar Nova Tarefa";
  modal.style.display = "block";
});

spanClose.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;
  const prioridade = document.getElementById("prioridade").value;
  const data = document.getElementById("data_validade").value;

  let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

  if (editIndex !== null) {
    tarefas[editIndex] = { titulo, descricao, prioridade, data, status: tarefas[editIndex].status };
  } else {
    tarefas.push({ titulo, descricao, prioridade, data, status: "fazer" });
  }

  localStorage.setItem("tarefas", JSON.stringify(tarefas));

  modal.style.display = "none";
  form.reset();
  exibirTarefas();
});

function exibirTarefas() {
  const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

  document.getElementById("fazer-lista").innerHTML = "";
  document.getElementById("progresso-lista").innerHTML = "";
  document.getElementById("concluido-lista").innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const div = document.createElement("div");
    div.classList.add("tarefa", tarefa.prioridade.toLowerCase());
    div.dataset.index = index;

    div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>${tarefa.descricao}</p>
            <div class="meta">Prioridade: ${tarefa.prioridade} • ${tarefa.data}</div>

            <div class="acoes" style="margin-top: 10px;">
                <button class="mover">Mover</button>
                <button class="editar">Editar</button>
                <button class="excluir remover">Excluir</button>
            </div>
        `;

    div.querySelector(".mover").addEventListener("click", () => moverTarefa(index));

    div.querySelector(".editar").addEventListener("click", () => editarTarefa(index));

    div.querySelector(".excluir").addEventListener("click", () => excluirTarefa(index));

    document.getElementById(tarefa.status + "-lista").appendChild(div);
  });
}

function editarTarefa(index) {
  const tarefas = JSON.parse(localStorage.getItem("tarefas"));
  const t = tarefas[index];

  editIndex = index;

  document.getElementById("titulo").value = t.titulo;
  document.getElementById("descricao").value = t.descricao;
  document.getElementById("prioridade").value = t.prioridade;
  document.getElementById("data_validade").value = t.data;

  modal.querySelector("h2").textContent = "Editar Tarefa";
  modal.style.display = "block";
}

function excluirTarefa(index) {
  if (!confirm("Deseja excluir esta tarefa?")) return;

  let tarefas = JSON.parse(localStorage.getItem("tarefas"));
  tarefas.splice(index, 1);

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  exibirTarefas();
}

function moverTarefa(index) {
  let tarefas = JSON.parse(localStorage.getItem("tarefas"));

  const ordem = ["fazer", "progresso", "concluido"];

  let atual = tarefas[index].status;
  let pos = ordem.indexOf(atual);

  let novoStatus = ordem[(pos + 1) % ordem.length];

  tarefas[index].status = novoStatus;

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  exibirTarefas();
}

document.addEventListener("DOMContentLoaded", exibirTarefas);