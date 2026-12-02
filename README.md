# JP Água & Gás — Sistema Web de Gestão de Pedidos

Projeto de extensão desenvolvido para a disciplina de **Desenvolvimento de Software para Web (2026.2)** — Universidade Federal do Ceará (UFC) — Campus Quixadá.

## 1. Descrição da solução

O **JP Água & Gás** é uma aplicação web responsiva desenvolvida para substituir o controle manual em papel utilizado pelo João Paulo, microempreendedor autônomo de entregas de água e gás na cidade de Quixadá-CE.

A solução divide-se em duas interfaces integradas via armazenamento local do navegador (`localStorage`):
- **Visão do cliente (`realizarPedidos.html`):** Interface mobile-first que permite realizar pedidos rapidamente sem necessidade de login ou cadastro prévio, com cálculo automático de valores e revisão antes do envio.
- **Visão do entregador (`painelGerencial.html`):** Painel administrativo para acompanhamento de entregas em tempo real, visualização de métricas diárias e atualização do status de cada pedido.

---

## 2. Funcionalidades implementadas

### Tela de pedidos (cliente)
- **Controle dinâmico de quantidade:** Botões de incremento (`+`) e decremento (`-`) com cálculo instantâneo do valor total do pedido (`R$ 6,50` por garrafão).
- **Validação de formulário:** Verificação nativa de preenchimento obrigatório para nome, telefone, endereço e forma de pagamento (Pix, Dinheiro ou Cartão).
- **Modal de revisão:** Exibição de um resumo completo antes da confirmação final, permitindo voltar para editar ou concluir o pedido.
- **Feedback visual (Toast):** Notificação flutuante confirmando o envio do pedido e persistência automática no `localStorage`.

### Painel de entregas (JP - Administrativo)
- **Indicadores automáticos (Métricas):** Atualização dinâmica do total de pedidos do dia, pedidos pendentes, quantidade de garrafões a entregar e valor total faturado.
- **Tabela construída via DOM:** Renderização dinâmica dos pedidos salvos no navegador utilizando manipulação de elementos (`createElement`, `textContent` e `replaceChildren`).
- **Filtros por status:** Filtragem instantânea entre *Todos*, *Pendente*, *Em rota* e *Entregue*.
- **Gestão de fluxo de entrega:** Avanço de status com um clique (`Pendente` -> `Em rota` -> `Entregue`), salvando o estado atualizado automaticamente.

---

## 3. Estrutura do projeto

```text
Sistema-Web/
├── docs/
│   └── documentacao_projeto.md   # Diagnóstico comunitário, público, objetivos e proposta
├── src/
│   ├── assets/                   # Logotipos e ícones
│   ├── pages/
│   │   ├── realizarPedidos.html  # Interface pública para pedidos do cliente
│   │   └── painelGerencial.html  # Painel administrativo do entregador
│   ├── scripts/
│   │   ├── pedido.js             # Lógica de cálculo, modal e envio de pedidos
│   │   └── painel.js             # Leitura do localStorage, métricas, filtros e DOM
│   └── styles/
│       └── style.css             # Estilização global, layout responsivo e media queries
├── .gitignore
└── README.md
```

---

## 4. Instruções de execução

Como o sistema utiliza `localStorage` para compartilhar os pedidos entre a tela do cliente e o painel do entregador, ambas as páginas devem ser abertas no **mesmo navegador e na mesma origem** (ex.: utilizando a extensão **Live Server** no VS Code):

1. Clone ou baixe este repositório em sua máquina.
2. Abra a pasta do projeto no VS Code e inicie o **Live Server** (ou abra os arquivos pelo mesmo servidor local).
3. **Para simular um cliente:** Acesse `src/pages/realizarPedidos.html`, escolha a quantidade de garrafões, preencha os dados de entrega, revise no modal e clique em **"Tudo certo, pedir!"**.
4. **Para gerenciar as entregas:** Acesse `src/pages/painelGerencial.html` no mesmo navegador. O pedido recém-criado aparecerá na tabela com status **Pendente**, permitindo filtrá-lo e avançar seu status para **Em rota** e **Entregue**.

---

## 5. Tecnologias utilizadas

- **HTML5 Semântico**
- **CSS3** (Flexbox, CSS Grid, Variáveis CSS e Media Queries *mobile-first*)
- **JavaScript (ES6+)** (Manipulação de DOM sem `innerHTML`, delegação de eventos e `localStorage`)

---

## 6. Telas

### Visão do cliente
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/4ce015ad-0915-4a7c-8eae-3115d64015cf" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/ebff7025-6ac2-4159-8fc0-f01464e97ed2" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/e3b8b33a-dd4a-4eda-ab3d-6277219ed3be" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/8a51b300-84cf-4069-8480-c8ca4ec17a70" />

### Visão do entregador
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/e7f99ca6-a039-422c-bb0c-981b52d8d30a" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/5315c338-09ea-4353-8fce-d861ad6a17a9" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/0c1d7bab-2633-4f77-bf3b-b5cffe6f0ac0" />
<img width="1363" height="650" alt="image" src="https://github.com/user-attachments/assets/26386f0b-085b-4c51-bc25-3dc8c9d40566" />

---

## 7. Equipe

| Nome Completo | Matrícula | Curso |
| :--- | :--- | :--- |
| *Isaque Abraão de Andrade Pessoa Vitoriano* | *579359* | *Sistemas de Informação* |
