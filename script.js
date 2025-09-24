const input = document.getElementById("produto");
const btnAdicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista-produtos");
const btnLimpar = document.getElementById("limpar");

const spanComprados = document.getElementById("comprados");
const spanFaltando = document.getElementById("faltando");

function atualizarContagem() {
  const itens = lista.querySelectorAll("li");
  const comprados = lista.querySelectorAll(".comprado").length;
  const faltando = itens.length - comprados;
}

function adicionarProduto() {
  const nomeProduto = input.value.trim();
  

  if (nomeProduto === "") {
    alert("Por favor, digite o nome de um produto!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = nomeProduto;

  li.addEventListener("click", () => {
    li.classList.toggle("comprados");
    atualizarContagem();
  });

  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "X";
  btnExcluir.classList.add("excluir");

  btnExcluir.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    atualizarContagem();
  });

  li.appendChild(btnExcluir);
  lista.appendChild(li);

  input.value = "";
  atualizarContagem();
}

btnAdicionar.addEventListener("click", adicionarProduto);

btnLimpar.addEventListener("click", () => {
  lista.innerHTML = "";
  atualizarContagem();
});

function atualizarContagem() {
    let itensConcluidos = document.querySelectorAll("#lista .concluida").length;
    let totalItens = document.querySelectorAll("#lista li").length;
    let itensPendentes = totalItens - itensConcluidos;

    spanComprados.innerHTML =  itensConcluidos;
    spanFaltando.innerHTML = itensPendentes;
}