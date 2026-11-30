const btnMais = document.querySelector(".btn-mais");
const btnMenos = document.querySelector(".btn-menos");
const valorTotal = document.querySelector(".valor-total");
const qtdGarrafoes = document.getElementById("qtd_garrafoes");
const pedidoCliente = document.querySelector("#form-pedido");
const modalPedido = document.getElementById("modal-resumo");

const VALORGARRAFAO = 6.5;
let quantidade = 1;
let pedidoAtual = null;

const valorTotalPedido = (quantidade) => {
  const totalEmReais = (quantidade * VALORGARRAFAO)
    .toFixed(2)
    .replace(".", ",");
  valorTotal.textContent = `R$ ${totalEmReais}`;
};

btnMenos.disabled = true;

btnMais.addEventListener("click", () => {
  quantidade++;
  qtdGarrafoes.textContent = quantidade;
  btnMenos.disabled = false;

  valorTotalPedido(quantidade);
});

btnMenos.addEventListener("click", () => {
  if (qtdGarrafoes.textContent <= 1) {
    btnMenos.disabled = true;
    return;
  }

  quantidade--;
  qtdGarrafoes.textContent = quantidade;

  valorTotalPedido(quantidade);
});

pedidoCliente.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nomeCliente = document.getElementById("nome").value.trim();
  const telefoneCliente = document.getElementById("telefone").value.trim();
  const enderecoCliente = document.getElementById("endereco").value.trim();
  const pagamentoEscolhido = document.querySelector(
    'input[name="pagamento"]:checked',
  ).value;

  pedidoAtual = {
    id: Date.now(),
    cliente: nomeCliente,
    telefone: telefoneCliente,
    endereco: enderecoCliente,
    quantidade: quantidade,
    pagamento: pagamentoEscolhido,
    total: valorTotal.textContent,
    status: "Pendente",
  };

  document.getElementById("resumo-nome").textContent = pedidoAtual.cliente;
  document.getElementById("resumo-telefone").textContent = pedidoAtual.telefone;
  document.getElementById("resumo-endereco").textContent = pedidoAtual.endereco;
  document.getElementById("resumo-qtd").textContent = pedidoAtual.quantidade;
  document.getElementById("resumo-pagamento").textContent =
    pedidoAtual.pagamento.toUpperCase();
  document.getElementById("resumo-total").textContent = pedidoAtual.total;

  modalPedido.classList.add("ativo");
});

document.getElementById("btn-voltar").addEventListener("click", (evento) => {
  evento.preventDefault();
  modalPedido.classList.remove("ativo");
});

document.getElementById("btn-finalizar").addEventListener("click", (evento) => {
  evento.preventDefault();

  if (!pedidoAtual) return;

  const pedidosSalvos = JSON.parse(localStorage.getItem("pedidos_jp")) || [];
  pedidosSalvos.push(pedidoAtual);
  localStorage.setItem("pedidos_jp", JSON.stringify(pedidosSalvos));

  modalPedido.classList.remove("ativo");
  pedidoCliente.reset();
  quantidade = 1;
  btnMenos.disabled = true;
  valorTotalPedido(quantidade);
  pedidoAtual = null;

  const toast = document.getElementById("toast");
  toast.classList.add("mostrar");

  setTimeout(() => {
    toast.classList.remove("mostrar");
  }, 3000);
});
