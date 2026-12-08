# Entrega — Atividade prática: Doc as Code

**Integrantes:** Alberto Cesar e Lucas Gabriel

**Tema:** Sistema de Biblioteca (sistema fictício de biblioteca escolar do IFAL)

- **Site publicado:** https://albertojbe.github.io/docs-meu-sistema/
- **Repositório:** https://github.com/albertojbe/docs-meu-sistema

## Reflexão

Adotar *Docs as Code* mudou a forma de escrever a documentação: ela passou a viver no mesmo repositório do site, em Markdown e MDX, e cada alteração virou um commit com autor e data. A vantagem mais perceptível foi a rastreabilidade — dá para saber quem escreveu cada página e o que mudou entre versões — somada à validação automática de links quebrados durante o build, algo que um editor de texto comum ou uma wiki não garante. Também foi simples reutilizar recursos: abas, admonitions, tabelas e diagramas Mermaid são apenas texto versionável, sem depender de ferramentas externas. Como limitação, há uma curva de aprendizado maior: é preciso conhecer Git, front matter, estrutura de pastas e um pouco de MDX, e um erro de sintaxe pode impedir a publicação de todo o site. A edição direta no navegador, típica de wikis, é mais rápida para correções pequenas, mas perde o histórico organizado e a revisão por commits. Para o trabalho em dupla, o fluxo funcionou bem: cada integrante pôde escrever uma categoria e o GitHub Actions publicou o site sem etapas manuais a cada push.
