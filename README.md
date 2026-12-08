# Sistema de Biblioteca — documentação

Site de documentação técnica do **Sistema de Biblioteca**, construído com [Docusaurus](https://docusaurus.io/) e publicado no GitHub Pages.

- **Site:** https://albertojbe.github.io/docs-meu-sistema/
- **Repositório:** https://github.com/albertojbe/docs-meu-sistema

## Estrutura

- `docs/` — páginas da documentação (Guia do Usuário e Arquitetura).
- `blog/` — registro de-versões do sistema.
- `src/pages/` — página inicial e página “Sobre”.
- `static/img/` — logo, ilustrações e favicon.
- `.github/workflows/deploy.yml` — publicação automática no GitHub Pages.

## Desenvolvimento local

Requisito: Node.js 20 ou superior.

```bash
npm install
npm run start
```

O site fica disponível em http://localhost:3000/docs-meu-sistema/.

## Build e publicação

```bash
npm run build
npm run serve
```

O build gera a pasta `build/`. A cada push na branch `main`, o workflow
`.github/workflows/deploy.yml` executa `npm ci` + `npm run build` e publica o
resultado no GitHub Pages. A fonte de publicação do repositório deve estar
configurada como **GitHub Actions** (Settings > Pages > Build and deployment).
