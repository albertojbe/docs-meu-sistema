---
sidebar_position: 1
title: Visão geral da arquitetura
description: Componentes e fluxos do Sistema de Biblioteca.
---

# Visão geral da arquitetura

O Sistema de Biblioteca segue uma arquitetura em três camadas: uma interface web, uma API REST e um banco de dados relacional. Essa separação permite que a interface seja atualizada sem alterar as regras de negócio.

```mermaid
flowchart LR
  U[Usuário] --> F[Front-end Web]
  F --> A[API REST]
  A --> B[(Banco de Dados)]
  A --> R[Módulo de Relatórios]
  R --> B
```

## Componentes

- **Front-end Web:** interface em React, responsável por login, consultas ao acervo e formulários de empréstimo e devolução.
- **API REST:** serviço em Node.js com Express, que valida as operações e aplica as regras de prazo, multa e disponibilidade.
- **Banco de dados:** PostgreSQL, onde ficam obras, exemplares, leitores e empréstimos.
- **Módulo de Relatórios:** consultas agregadas sobre uso do acervo, atrasos e títulos mais procurados.

:::note[Comunicação entre camadas]
O front-end consome apenas a API REST; ele não acessa o banco de dados diretamente. Toda alteração passa pela validação da API, o que mantém as regras de negócio em um único lugar.
:::

## Fluxo típico de um empréstimo

1. O leitor é autenticado pelo front-end.
2. A API verifica se o exemplar está disponível e se o leitor está ativo.
3. O empréstimo é gravado e o exemplar passa a constar como indisponível.
4. Na devolução, a API recalcula a disponibilidade e registra eventual multa.

Para conhecer as tabelas envolvidas, continue no [modelo de dados](./modelo-de-dados.md). Se preferir começar pelo uso do sistema, veja a [visão geral](../intro.md) ou o [Guia do Usuário](../guia-do-usuario/primeiros-passos.md).
