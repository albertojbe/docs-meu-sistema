---
sidebar_position: 2
title: Primeiros passos
description: Cadastre um livro e registre seu primeiro empréstimo no Sistema de Biblioteca.
---

# Primeiros passos

Depois de concluir a [instalação](./instalacao.mdx), entre no sistema com sua conta. O menu lateral reúne as quatro operações do dia a dia: acervo, empréstimos, devoluções e relatórios.

## 1. Cadastrar um livro

1. Abra **Acervo > Novo livro**.
2. Informe título, autor, editora e ano de publicação.
3. Preencha o ISBN e escolha a categoria.
4. Clique em **Salvar**. O sistema gera o código do exemplar.

:::tip[Dica]
Use a busca por ISBN para preencher automaticamente os dados do livro e evitar digitação duplicada.
:::

## 2. Registrar um empréstimo

1. Abra **Empréstimos > Novo empréstimo**.
2. Informe o código do leitor e o código do exemplar.
3. Confirme a data de devolução prevista (por padrão, 14 dias).
4. Clique em **Confirmar empréstimo**.

O [modelo de dados](../arquitetura/modelo-de-dados.md) explica como empréstimo, leitor e exemplar se relacionam no banco de dados.

## 3. Devolver o exemplar

1. Abra **Empréstimos > Em devolução**.
2. Localize o empréstimo pelo código do leitor.
3. Confira a data e registre a devolução.
4. Se houver atraso, o sistema calcula a multa automaticamente.

:::danger[Cuidado]
Excluir um leitor apaga também o histórico de empréstimos dele. Para preservar o histórico, use **Inativar leitor** em vez de excluir.
:::

## Próximos passos

- Entenda o [fluxo da arquitetura](../arquitetura/visao-geral.md).
- Consulte as [novidades](/blog) para saber o que mudou na versão 1.0.
