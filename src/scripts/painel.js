const tbody = document.querySelector(".tabela-dados tbody");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
let filtroAtual = "Todos";

const pedidosIniciais = [
  {
    id: 1,
    cliente: "Maria Silva",
    telefone: "(85) 92341-3486",
    quantidade: 2,
    endereco: "Rua Principal, 120 - Combate",
    pagamento: "PIX",
    total: "R$ 13,00",
    status: "Pendente",
  },
  {
    id: 2,
    cliente: "João Santos",
    telefone: "(85) 98938-6792",
    quantidade: 1,
    endereco: "Rua do Triângulo, 1091 - Centro",
    pagamento: "DINHEIRO",
    total: "R$ 6,50",
    status: "Em rota",
  },
  {
    id: 3,
    cliente: "Ana Costa",
    telefone: "(85) 92348-3224",
    quantidade: 3,
    endereco: "Rua Padre Conceição, 78 - Planalto Universitário",
    pagamento: "CARTAO",
    total: "R$ 19,50",
    status: "Entregue",
  },
];

let dadosSalvos = JSON.parse(localStorage.getItem("pedidos_jp")) || [];
let pedidos = Array.isArray(dadosSalvos)
  ? dadosSalvos.filter(
      (item) => item && typeof item === "object" && item.status,
    )
  : [];

if (pedidos.length === 0) {
  pedidos = pedidosIniciais;
  localStorage.setItem("pedidos_jp", JSON.stringify(pedidos));
}

function atualizarMetricas() {
  const totalPedidos = pedidos.length;
  const pendentes = pedidos.filter((p) => p.status === "Pendente").length;

  const garrafoesAEntregar = pedidos
    .filter((p) => p.status !== "Entregue")
    .reduce((soma, p) => soma + Number(p.quantidade), 0);

  const faturado = pedidos
    .filter((p) => p.status === "Entregue")
    .reduce((soma, p) => {
      const valorNumerico = parseFloat(
        p.total.replace("R$", "").replace(".", "").replace(",", ".").trim(),
      );
      return soma + (isNaN(valorNumerico) ? 0 : valorNumerico);
    }, 0);

  document.getElementById("metrica-total").textContent = totalPedidos;
  document.getElementById("metrica-pendentes").textContent = pendentes;
  document.getElementById("metrica-garrafoes").textContent = garrafoesAEntregar;
  document.getElementById("metrica-faturado").textContent =
    `R$ ${faturado.toFixed(2).replace(".", ",")}`;
}

function criarLinhaPedido(pedido) {
  const tr = document.createElement("tr");

  const tdCliente = document.createElement("td");
  tdCliente.className = "dados-cliente";

  const strongNome = document.createElement("strong");
  strongNome.textContent = pedido.cliente;

  const spanTelefone = document.createElement("span");
  spanTelefone.textContent = pedido.telefone;

  tdCliente.append(strongNome, spanTelefone);

  const tdQtd = document.createElement("td");
  tdQtd.className = "destaque-qtd";
  tdQtd.textContent = pedido.quantidade;

  const tdEndereco = document.createElement("td");
  tdEndereco.textContent = pedido.endereco;

  const tdPagamento = document.createElement("td");
  tdPagamento.textContent = pedido.pagamento;

  const tdStatus = document.createElement("td");
  const spanEtiqueta = document.createElement("span");
  spanEtiqueta.textContent = pedido.status;

  if (pedido.status === "Pendente") {
    spanEtiqueta.className = "etiqueta status-pendente";
  } else if (pedido.status === "Em rota") {
    spanEtiqueta.className = "etiqueta status-rota";
  } else {
    spanEtiqueta.className = "etiqueta status-concluido";
  }
  tdStatus.appendChild(spanEtiqueta);

  const tdAcao = document.createElement("td");
  if (pedido.status === "Pendente" || pedido.status === "Em rota") {
    const btnAcao = document.createElement("button");
    btnAcao.dataset.id = pedido.id;

    if (pedido.status === "Pendente") {
      btnAcao.className = "btn-acao btn-rota";
      btnAcao.textContent = "Marcar em rota";
    } else {
      btnAcao.className = "btn-acao btn-entregue";
      btnAcao.textContent = "Marcar entregue";
    }

    tdAcao.appendChild(btnAcao);
  }

  tr.append(tdCliente, tdQtd, tdEndereco, tdPagamento, tdStatus, tdAcao);
  return tr;
}

function renderizarTabela() {
  tbody.replaceChildren();

  const pedidosFiltrados =
    filtroAtual === "Todos"
      ? pedidos
      : pedidos.filter((p) => p.status === filtroAtual);

  if (pedidosFiltrados.length === 0) {
    const trVazio = document.createElement("tr");
    const tdVazio = document.createElement("td");
    tdVazio.colSpan = 6;
    tdVazio.style.textAlign = "center";
    tdVazio.textContent = "Nenhum pedido encontrado neste status.";

    trVazio.appendChild(tdVazio);
    tbody.appendChild(trVazio);
    return;
  }

  pedidosFiltrados.forEach((pedido) => {
    const linha = criarLinhaPedido(pedido);
    tbody.appendChild(linha);
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    filtroAtual = botao.textContent.trim();
    renderizarTabela();
  });
});

tbody.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".btn-acao");
  if (!botao) return;

  const idPedido = Number(botao.dataset.id);
  const pedido = pedidos.find((p) => p.id === idPedido);
  if (!pedido) return;

  if (pedido.status === "Pendente") {
    pedido.status = "Em rota";
  } else if (pedido.status === "Em rota") {
    pedido.status = "Entregue";
  }

  localStorage.setItem("pedidos_jp", JSON.stringify(pedidos));
  atualizarMetricas();
  renderizarTabela();
});

atualizarMetricas();
renderizarTabela();
