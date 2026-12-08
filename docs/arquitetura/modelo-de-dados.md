---
sidebar_position: 2
title: Modelo de dados
description: Entidades, atributos e relacionamentos do banco de dados do Sistema de Biblioteca.
---

# Modelo de dados

O banco de dados é relacional e foi modelado para separar o título intelectual (obra) de cada cópia física (exemplar). Assim, o sistema controla disponibilidade por exemplar sem duplicar os dados da obra.

## Entidades principais

| Entidade | Descrição | Campos principais |
| :--- | :--- | :--- |
| `categoria` | Agrupa obras por assunto. | `id`, `nome` |
| `obra` | Título intelectual cadastrado no acervo. | `id`, `titulo`, `autor`, `isbn`, `ano`, `categoria_id` |
| `exemplar` | Cópia física de uma obra, com código próprio. | `id`, `codigo`, `obra_id`, `disponivel` |
| `leitor` | Pessoa autorizada a retirar livros. | `id`, `nome`, `matricula`, `ativo` |
| `emprestimo` | Registro de retirada e devolução. | `id`, `exemplar_id`, `leitor_id`, `retirado_em`, `data_devolucao`, `devolvido_em` |

## Relacionamentos

- Uma **categoria** possui muitas **obras**; cada obra pertence a uma categoria.
- Uma **obra** possui muitos **exemplares**; cada exemplar pertence a uma obra.
- Um **leitor** pode ter muitos **empréstimos**; cada empréstimo pertence a um leitor.
- Um **exemplar** pode ter muitos **empréstimos** ao longo do tempo, mas apenas um empréstimo ativo por vez.

## Consulta útil: exemplares em atraso

```sql title="Consulta de exemplares em atraso" {3}
SELECT e.codigo, l.nome, em.data_devolucao
FROM emprestimo em
JOIN exemplar e ON e.id = em.exemplar_id
JOIN leitor l ON l.id = em.leitor_id
WHERE em.data_devolucao < CURRENT_DATE
  AND em.devolvido_em IS NULL;
```

:::warning[Integridade referencial]
As chaves estrangeiras usam `ON DELETE RESTRICT`. Por isso, não é possível excluir um leitor que possui empréstimos registrados: use a inativação para preservar o histórico.
:::

Voltar à [visão geral da arquitetura](./visao-geral.md) ou consultar o [Guia do Usuário](../guia-do-usuario/primeiros-passos.md).
