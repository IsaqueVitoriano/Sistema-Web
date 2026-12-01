# Documentação do Projeto de Extensão — JP Água & Gás

## 1. Apresentação do problema identificado na comunidade

Durante o levantamento realizado junto à comunidade de Quixadá-CE, identificou-se que a gestão de pedidos do **JP Água & Gás** é realizada de forma 100% manual, utilizando um caderno de papel para anotações diárias.

Como ele trabalha sozinho realizando entregas em toda a cidade, recebe pedidos por WhatsApp, ligações telefônicas e presencialmente enquanto está em trânsito. O principal problema relatado é a **perda de informações e o esquecimento de pedidos**: por não conseguir anotar imediatamente no caderno durante o deslocamento, pedidos acabam sendo esquecidos, gerando atrasos, perda de vendas e insatisfação dos clientes.

---

## 2. Público beneficiado e interação comunitária

- **Beneficiário direto:** João Paulo, microempreendedor autônomo que atua desde 2024 na comercialização e entrega domiciliar de água e gás de cozinha em Quixadá-CE, operando diariamente das 9h às 20h.
- **Beneficiários indiretos:** Moradores e famílias da comunidade local de Quixadá que dependem do serviço essencial de abastecimento rápido e confiável.
- **Registro da interação:** O diálogo inicial foi realizado em **19/10/2026** por meio de levantamento de requisitos via WhatsApp. O empreendedor validou positivamente a proposta, destacando que centralizar os pedidos em uma aplicação web e visualizá-los em uma tabela de controle resolveria diretamente as falhas de anotação no dia a dia.
  - **Evidências do contato:** https://drive.google.com/drive/folders/1sHrz9P3_7X2cx2phUkYQcbQjDirzX8-p?usp=sharing

---

## 3. Objetivos do projeto

### Objetivo geral
Desenvolver uma aplicação web simples, responsiva e intuitiva que elimine a dependência do caderno de papel, centralizando o recebimento e o acompanhamento de pedidos de água e gás.

### Objetivos específicos
- Reduzir a taxa de esquecimento de pedidos realizados durante o horário de entregas.
- Facilitar a solicitação de pedidos pelos clientes através de dispositivos móveis, sem barreiras de cadastro.
- Oferecer ao entregador uma visão clara e organizada dos pedidos pendentes, em rota e concluídos, acompanhada de indicadores financeiros e operacionais básicos.

---

## 4. Proposta de solução e escopo

A solução consiste em um sistema web dividido em dois módulos principais:

1. **Interface de pedidos (cliente):** Página responsiva onde o consumidor seleciona a quantidade de garrafões, visualiza o valor total calculado automaticamente, informa nome, telefone, endereço e forma de pagamento, e confirma o pedido através de um modal de revisão.
2. **Painel gerencial de entregas (microempreendedor JP):** Dashboard administrativo que exibe indicadores resumidos do dia (total de pedidos, pendentes, garrafões a entregar e faturamento) e uma tabela interativa com filtros por status e botões de atualização rápida do andamento de cada entrega.

### Escopo e limitações da versão atual
- **Incluído:** Cálculo automático de valores, validação de campos, persistência local via `localStorage`, filtragem por status e atualização de métricas em tempo real no navegador.
- **Fora do escopo inicial:** Integração com banco de dados em nuvem (backend), roteirização automatizada via GPS e controle avançado de estoque.