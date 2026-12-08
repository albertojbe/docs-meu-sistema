# **Atividade prática \- Doc as Code**

Ao final desta atividade, cada dupla terá um site de documentação técnica construído com Docusaurus, versionado no GitHub e publicado no GitHub Pages, documentando um sistema de software real ou fictício.

## **Informações gerais**

| Item | Descrição |
| :---- | :---- |
| Formato | Atividade prática guiada, em dupla |
| Produto final | Site estático de documentação publicado em https\://\<usuario\>.github.io/\<repositorio\>/ |

### 

### **Objetivos de aprendizagem**

Ao concluir a atividade, o aluno deverá ser capaz de:

> 1. Explicar o que é um gerador de sites estáticos e em que situações ele é vantajoso.  
> 2. Criar e executar localmente um projeto Docusaurus.  
> 3. Escrever documentação em Markdown e MDX, organizada por barras laterais (sidebars).  
> 4. Configurar identidade, idioma e navegação do site.  
> 5. Gerar o build de produção e publicar o site com GitHub Actions e GitHub Pages.

### **Pré-requisitos**

> * Conta no GitHub para cada integrante e noções básicas de Git (add, commit, push).  
> * Familiaridade com Markdown (títulos, listas, links, blocos de código).  
> * Computador com Node.js 20 ou superior (recomenda-se a versão LTS), Git e VS Code instalados. No Windows, o Git for Windows já inclui o Git Bash.  
> * Extensões recomendadas do VS Code:  
  * **MDX** (unifiedjs.vscode-mdx): realce de sintaxe para arquivos .mdx.  
  * **Markdown All in One** (yzhang.markdown-all-in-one): atalhos e pré-visualização de Markdown.  
  * **Code Spell Checker** com o dicionário **Brazilian Portuguese**: correção ortográfica do texto.

### **Tema da documentação**

Cada dupla documentará um sistema. A sugestão é usar o projeto desenvolvido em Projeto Integrador de Software; a dupla que não tiver um projeto pode documentar um sistema fictício, como um sistema de controle de biblioteca. O tema deve ser informado ao professor na primeira aula.

### **Convenções deste roteiro**

> * Todos os comandos usam a sintaxe do Bash e funcionam no **Git Bash** (Windows) e no terminal do Ubuntu.  
> * No VS Code, abra o terminal integrado com **Ctrl \+ '** (ou menu *Terminal \> New Terminal*). No Windows, escolha **Git Bash** na seta ao lado do botão **\+**; para torná-lo o padrão, use o comando *Terminal: Select Default Profile* (**Ctrl \+ Shift \+ P**).  
> * Ao final de cada parte há um **Checkpoint**: só avance quando ele estiver cumprido.

### **Checkpoint inicial**

No terminal integrado do VS Code, execute:

```sh
node -vnpm -vgit --version
```

> * node \-v mostra v20 ou superior (ex.: v26.13.1).  
> * npm \-v e git \--version mostram um número de versão, sem erro.

Se for a primeira vez que o Git é usado no computador, configure nome, e-mail (o mesmo da conta GitHub) e a forma como o git pull combina alterações:

```sh
git config --global user.name "Seu Nome"git config --global user.email "seu.email@exemplo.com"git config --global pull.rebase false
```

## **Parte 1: Criando o projeto**

Nesta parte você gera o esqueleto do site a partir do modelo oficial classic e o executa no seu computador.

### **1.1 Escolha a pasta de trabalho**

No terminal integrado do VS Code, vá para a pasta onde ficarão seus projetos (no Ubuntu em português, a pasta pode se chamar Documentos):

```sh
cd ~/Documents
```

### **1.2 Gere o projeto**

Troque docs-meu-sistema pelo nome do seu projeto, usando apenas letras minúsculas, números e hífens. **Esse nome será também o nome do repositório no GitHub.**

```sh
npx --yes create-docusaurus@latest docs-meu-sistema classic --javascript --package-manager npm
```

O que cada parte faz:

| Trecho | Função |
| :---- | :---- |
| npx \--yes | Baixa e executa o instalador sem pedir confirmação |
| create-docusaurus@latest | Usa a versão mais recente do gerador de projetos |
| docs-meu-sistema | Nome da pasta do projeto |
| classic | Modelo com documentação, blog e páginas |
| \--javascript | Usa a variante em JavaScript (sem TypeScript) |
| \--package-manager npm | Instala as dependências com o npm |

As opções \--javascript e \--package-manager evitam perguntas interativas, que às vezes não respondem às setas do teclado no Git Bash. A instalação leva de 1 a 5 minutos, conforme a internet.

### **1.3 Abra o projeto no VS Code**

```sh
cd docs-meu-sistemacode .
```

Uma nova janela do VS Code será aberta com o projeto. Feche a janela anterior e use o terminal integrado da nova janela a partir daqui. Se o comando code não for reconhecido, use *File \> Open Folder* e selecione a pasta.

### **1.4 Execute o servidor de desenvolvimento**

```sh
npm run start
```

O navegador abrirá em http\://localhost:3000 com o site de exemplo. O servidor fica em execução e recarrega a página sempre que um arquivo é salvo. Para encerrá-lo, pressione **Ctrl \+ C** no terminal.

**Dica:** abra um segundo terminal (botão **\+**) para executar outros comandos sem parar o servidor.

### **1.5 Teste o recarregamento automático**

> 1. Abra docs/intro.md.  
> 2. Troque o título \# Tutorial Intro por \# Olá, Docusaurus\! e salve com **Ctrl \+ S**.  
> 3. Observe a página *Tutorial* no navegador ser atualizada sozinha.

### **1.6 Crie o repositório e compartilhe com a dupla**

Para que os dois integrantes possam trabalhar, inclusive em casa e cada um no seu computador, o projeto precisa estar no GitHub desde já. Um integrante, que será o dono do repositório, faz os passos a seguir no computador em que o projeto foi criado.

> 1. Pare o servidor (**Ctrl \+ C**) e faça o primeiro *commit*:

```sh
git init -b maingit add .git commit -m "Cria projeto Docusaurus"
```

> 2. Publique o repositório. Ele deve ser **público** e ter **exatamente o nome da pasta do projeto** (ex.: docs-meu-sistema), que será usado em projectName e baseUrl na Parte 3\.

**Pelo VS Code:** abra a visão *Source Control* (**Ctrl \+ Shift \+ G**), clique em **Publish Branch**, autorize o VS Code a acessar sua conta GitHub, escolha **Publish to GitHub public repository** e confirme o nome.

#### 

#### **No computador do colega**

Depois de aceitar o convite, o colega baixa o projeto e instala as dependências.

#### **Rotina de trabalho da dupla**

> * **Antes de começar** a trabalhar, atualize o projeto com git pull.  
> * **Ao terminar** cada parte ou sessão de trabalho, envie as alterações com git add ., git commit \-m "..." e git push.  
> * Se o git push for recusado porque o colega enviou algo antes, execute git pull e depois git push novamente.  
> * Combinem quem edita cada arquivo: os dois alterando o mesmo arquivo ao mesmo tempo gera conflitos. Na Parte 4, por exemplo, cada integrante pode escrever uma categoria da documentação.

### **Checkpoint 1**

> * O site de exemplo abre em http\://localhost:3000.  
> * A alteração em docs/intro.md aparece no navegador sem reiniciar o servidor.  
> * O repositório público está no GitHub e o colega foi adicionado como colaborador.  
> * O colega clonou o projeto e executou npm run start no próprio computador (pode ser feito depois, em casa).

## **Parte 2: Entendendo a estrutura do projeto**

Todo o site nasce de poucas pastas e arquivos de configuração. Explore-os no painel *Explorer* do VS Code enquanto lê a tabela.

`docs-meu-sistema/`  
`├── blog/                  # posts do blog (Markdown) e authors.yml`  
`├── docs/                  # páginas da documentação`  
`│   ├── intro.md`  
`│   ├── tutorial-basics/`  
`│   └── tutorial-extras/`  
`├── src/`  
`│   ├── components/        # componentes React reutilizáveis`  
`│   ├── css/custom.css     # cores e estilos globais`  
`│   └── pages/             # páginas avulsas (index.js = página inicial)`  
`├── static/img/            # imagens copiadas sem alteração para o site`  
`├── docusaurus.config.js   # configuração geral do site`  
`├── sidebars.js            # organização da barra lateral da documentação`  
`├── package.json           # dependências e scripts (start, build, serve)`  
`└── package-lock.json      # versões exatas instaladas (deve ir para o Git)`

| Pasta ou arquivo | Para que serve | Rota gerada no site |
| :---- | :---- | :---- |
| docs/ | Cada .md ou .mdx vira uma página; subpastas viram categorias | /docs/... |
| blog/ | Cada arquivo vira um post, ordenado por data | /blog/... |
| src/pages/ | Páginas fora da documentação, em React ou Markdown | /, /sobre etc. |
| static/ | Arquivos servidos como estão (imagens, PDFs, favicon) | /img/... |
| docusaurus.config.js | Título, URL, idioma, menu superior, rodapé, plugins | — |
| sidebars.js | Ordem e agrupamento das páginas em docs/ | — |
| build/ | Criada pelo npm run build; é o site pronto para publicar | — |

Os scripts mais usados, definidos em package.json, são:

| Comando | O que faz |
| :---- | :---- |
| npm run start | Servidor de desenvolvimento com recarregamento automático |
| npm run build | Gera o site estático na pasta build/ |
| npm run serve | Serve localmente o conteúdo de build/, para conferir o resultado final |
| npm run clear | Apaga caches; útil quando algo “estranho” acontece |

### **Checkpoint 2**

> * Você sabe em que pasta criar uma nova página de documentação, uma imagem e um post de blog.  
> * Você sabe a diferença entre npm run start e npm run build.

## **Parte 3: Configurando o site**

Todas as alterações desta parte são feitas em docusaurus.config.js. Altere apenas os trechos indicados e mantenha o restante do arquivo. Nos exemplos, substitua \<usuario\> pelo seu usuário do GitHub e docs-meu-sistema pelo nome do seu projeto.

### **3.1 Identidade e endereço de publicação**

Localize o início do objeto config e ajuste os campos:

```js
const config = {  title: 'Sistema de Biblioteca',  tagline: 'Documentação técnica e guia do usuário',  favicon: 'img/favicon.ico',  // Endereço final no GitHub Pages  url: 'https://<usuario>.github.io',  baseUrl: '/docs-meu-sistema/',  organizationName: '<usuario>',       // dono do repositório  projectName: 'docs-meu-sistema',     // nome do repositório  trailingSlash: false,  onBrokenLinks: 'throw',  // ...};
```

**Atenção:** o baseUrl precisa começar e terminar com / e ser **idêntico ao nome do repositório**. Um baseUrl errado é a causa mais comum de site publicado sem estilos ou com a mensagem *"Your Docusaurus site did not load properly"*.

Ao mudar o baseUrl, o endereço local passa a ser http\://localhost:3000/docs-meu-sistema/.

### **3.2 Idioma português**

```js
  i18n: {    defaultLocale: 'pt-BR',    locales: ['pt-BR'],  },
```

Com isso, os textos do tema (“Próxima”, “Anterior”, “Editar esta página”, “Nesta página”) passam a aparecer em português automaticamente.

### **3.3 Link “Editar esta página”**

Dentro de presets, no bloco docs, aponte o editUrl para o seu repositório. Faça o mesmo no bloco blog:

```js
        docs: {          sidebarPath: './sidebars.js',          editUrl: 'https://github.com/<usuario>/docs-meu-sistema/tree/main/',        },
```

### **3.4 Menu superior (navbar)**

Em themeConfig.navbar, troque o título, os rótulos e o link do GitHub. **Não altere o sidebarId**, pois ele precisa coincidir com o nome definido em sidebars.js.

```js
      navbar: {        title: 'Sistema de Biblioteca',        logo: { alt: 'Logo do projeto', src: 'img/logo.svg' },        items: [          {            type: 'docSidebar',            sidebarId: 'tutorialSidebar',            position: 'left',            label: 'Documentação',          },          { to: '/blog', label: 'Novidades', position: 'left' },          {            href: 'https://github.com/<usuario>/docs-meu-sistema',            label: 'GitHub',            position: 'right',          },        ],      },
```

Para usar um logo próprio, salve a imagem em static/img/ e ajuste o src.

### **3.5 Rodapé (footer)**

Simplifique o rodapé: remova os links de Stack Overflow, Discord e X e deixe apenas links do seu projeto. Ajuste o copyright:

```js
        copyright: `Copyright © ${new Date().getFullYear()} Nome do Aluno — IFAL. Feito com Docusaurus.`,
```

### **3.6 Modo escuro como padrão (opcional)**

Dentro de themeConfig, acrescente:

```js
      colorMode: {        defaultMode: 'dark',        respectPrefersColorScheme: true,      },
```

### **Checkpoint 3**

> * O site abre em http\://localhost:3000/docs-meu-sistema/ com o novo título e tagline.  
> * O menu mostra “Documentação”, “Novidades” e “GitHub”, e os textos do tema estão em português.  
> * As alterações foram enviadas ao GitHub.

## **Parte 4: Escrevendo a documentação**

Esta é a parte central da atividade: substituir o tutorial de exemplo pela documentação do seu sistema, usando os recursos de Markdown e MDX do Docusaurus.

### **4.1 Remova o conteúdo de exemplo**

No *Explorer* do VS Code, apague as pastas docs/tutorial-basics e docs/tutorial-extras. Mantenha docs/intro.md, que será reescrito.

### **4.2 Estrutura mínima esperada**

Crie arquivos e pastas até chegar a esta organização (os nomes podem ser adaptados ao seu sistema):

`docs/`  
`├── intro.md                    # Visão geral do sistema`  
`├── guia-do-usuario/`  
`│   ├── _category_.json`  
`│   ├── instalacao.mdx          # usa abas (Tabs)`  
`│   └── primeiros-passos.md`  
`└── arquitetura/`  
    `├── _category_.json`  
    `├── visao-geral.md          # usa diagrama Mermaid`  
    `└── modelo-de-dados.md      # usa tabela`

### **4.3 Front matter: metadados da página**

Toda página pode começar com um bloco YAML entre \---, chamado *front matter*. Reescreva docs/intro.md assim:

```
---sidebar_position: 1sidebar_label: Visão geraltitle: Sistema de Bibliotecadescription: Visão geral do Sistema de Biblioteca do IFAL.---# Sistema de BibliotecaO **Sistema de Biblioteca** controla o acervo, os empréstimos e asdevoluções de livros de uma biblioteca escolar.## Para quem é esta documentação- **Usuários:** consulte o [Guia do Usuário](./guia-do-usuario/primeiros-passos.md).- **Desenvolvedores:** comece pela [Arquitetura](./arquitetura/visao-geral.md).
```

| Campo | Efeito |
| :---- | :---- |
| sidebar\_position | Ordem da página na barra lateral |
| sidebar\_label | Texto exibido na barra lateral (se diferente do título) |
| title | Título da página e da aba do navegador |
| description | Resumo usado por buscadores e em pré-visualizações de link |
| slug | Muda a URL da página (opcional) |

Links entre páginas devem apontar para o **arquivo** (./pasta/arquivo.md); o Docusaurus converte em URL e acusa erro no build se o arquivo não existir.

### **4.4 Categorias da barra lateral**

Cada subpasta de docs/ vira uma categoria. O arquivo \_category\_.json define o rótulo, a posição e uma página-índice gerada automaticamente:

```json
{  "label": "Guia do Usuário",  "position": 2,  "link": {    "type": "generated-index",    "description": "Como instalar e usar o Sistema de Biblioteca."  }}
```

Crie um \_category\_.json em cada pasta, com position 2 e 3\. O arquivo sidebars.js já vem configurado com type: 'autogenerated', que monta a barra lateral a partir das pastas; não é preciso editá-lo.

### **4.5 Recursos de Markdown do Docusaurus**

**Caixas de destaque (admonitions).** Existem cinco tipos: note, tip, info, warning e danger. O título entre colchetes é opcional:

```json
:::tip[Dica]Use a busca por ISBN para encontrar um livro mais rápido.::::::danger[Cuidado]Excluir um usuário apaga também o histórico de empréstimos.:::
```

**Blocos de código com título e linhas destacadas.** Após a linguagem, informe title e, entre chaves, as linhas a destacar. Exemplo da primeira linha de um bloco: \`\`\`js title="src/emprestimo.js" {2}.

**Tabelas, imagens e links** seguem o Markdown padrão. Guarde imagens em static/img/ e referencie com \!\[Tela de login\](/img/tela-login.png).

### **4.6 Abas com MDX (página de instalação)**

Arquivos .mdx aceitam componentes React. Crie docs/guia-do-usuario/instalacao.mdx com abas para Windows e Linux:

````
---sidebar_position: 1title: Instalação---import Tabs from '@theme/Tabs';import TabItem from '@theme/TabItem';# Instalação<Tabs groupId="sistema-operacional">  <TabItem value="windows" label="Windows" default>```powershellwinget install Biblioteca.App```  </TabItem>  <TabItem value="linux" label="Linux (Ubuntu)">```bashsudo apt install biblioteca-app```  </TabItem></Tabs>
````

As linhas em branco antes e depois de cada bloco de código dentro de TabItem são obrigatórias. Os comandos do exemplo são fictícios: substitua pelos do seu sistema.

### **4.7 Diagramas com Mermaid**

O Docusaurus desenha diagramas escritos em texto com a linguagem [Mermaid](https://mermaid.js.org/). Primeiro, instale o tema, usando **a mesma versão** de @docusaurus/core que aparece no package.json (ex.: 3.10.1):

```sh
npm install @docusaurus/theme-mermaid@3.10.1
```

Depois, em docusaurus.config.js, acrescente no nível principal do objeto config (se a chave markdown já existir, apenas inclua mermaid: true dentro dela):

```js
  markdown: {    mermaid: true,  },  themes: ['@docusaurus/theme-mermaid'],
```

Reinicie o servidor (**Ctrl \+ C** e npm run start) e use um bloco mermaid em docs/arquitetura/visao-geral.md:

````
```mermaidflowchart LR  U[Usuário] --> F[Front-end Web]  F --> A[API REST]  A --> B[(Banco de Dados)]```
````

### **4.8 Requisitos mínimos de conteúdo**

> * Pelo menos **5 páginas distribuídas em 2** **categorias**, com ordem definida.  
> * Pelo menos **3 tipos** diferentes de admonition.  
> * Pelo menos **2 blocos de código** com title, um deles com linha destacada.  
> * Uma página .mdx com **abas** (Tabs).  
> * Um **diagrama Mermaid** e uma **tabela**.  
> * Pelo menos **1 imagem** (captura de tela, logo ou diagrama).  
> * Pelo menos **3 links internos** entre páginas.  
> * Texto próprio, claro e em português correto; nada de “Lorem ipsum”.

### **Checkpoint 4**

> * A barra lateral mostra as duas categorias na ordem correta, e cada uma tem sua página-índice.  
> * As abas, o diagrama e as admonitions aparecem corretamente no navegador.  
> * *Um commit foi feito e enviado com git push:* git add . e git commit \-m "Escreve documentação do sistema".

## **Parte 5: Página inicial, blog e identidade visual**

O site já tem documentação; agora a página inicial, o blog e as cores devem refletir o seu sistema, e não o modelo do Docusaurus.

### **5.1 Página inicial**

A página inicial é o componente React em src/pages/index.js. O título e a tagline vêm do docusaurus.config.js; falta trocar o botão principal. Localize o \<Link\> do botão e altere o texto e o destino:

```js
<Link className="button button--secondary button--lg" to="/docs/intro">  Ler a documentação</Link>
```

Em seguida, abra src/components/HomepageFeatures/index.js e edite o array FeatureList: troque title e description dos três cartões pelos três principais recursos do seu sistema. As ilustrações (Svg) podem ser mantidas ou substituídas por imagens próprias em static/img/.

### **5.2 Cores do tema**

As cores ficam em src/css/custom.css, nas variáveis \--ifm-color-primary e suas variações (-dark, \-darker, \-light etc.). Use o **gerador de paleta** da página [Styling and Layout](https://docusaurus.io/docs/styling-layout) do Docusaurus: informe a cor principal desejada, copie as variáveis geradas e cole no bloco :root (tema claro) e no bloco \[data-theme='dark'\] (tema escuro).

### **5.3 Página “Sobre”**

Apague src/pages/markdown-page.md e crie src/pages/sobre.md. Páginas em Markdown dentro de src/pages/ viram rotas fora da documentação:

```
---title: Sobre---# Sobre o projetoDocumentação produzida na disciplina Tópicos Especiais em Sistemas deInformação — Bacharelado em Sistemas de Informação, IFAL Campus Maceió.**Autor(es):** Nome do Aluno
```

Inclua a página no menu, acrescentando este item em themeConfig.navbar.items:

```
{ to: '/sobre', label: 'Sobre', position: 'left' },
```

### **5.4 Blog de novidades**

O blog funciona como um registro de versões (*changelog*) do sistema.

> 1. Apague os posts de exemplo da pasta blog/, mantendo os arquivos authors.yml e tags.yml.  
> 2. Em blog/authors.yml, substitua os autores de exemplo por você:

```
aluno:  name: Nome do Aluno  title: Estudante de Sistemas de Informação — IFAL  url: https://github.com/<usuario>  image_url: https://github.com/<usuario>.png
```

> 3. Em blog/tags.yml, cadastre a tag que será usada:

```
lancamento:  label: Lançamento  permalink: /lancamento  description: Novas versões do sistema
```

> 4. Crie o post blog/2026-11-24-versao-1-0.md (o início do nome define a data do post):

```
---title: Versão 1.0 publicadaauthors: [aluno]tags: [lancamento]---
```

A primeira versão da documentação do Sistema de Biblioteca está no ar.

\<\!-- truncate \--\>

Nesta versão, documentamos a instalação, a arquitetura e o guia de uso.  
O comentário \<\!-- truncate \--\> marca onde termina o resumo exibido na lista de posts.

### **Checkpoint 5**

> * A página inicial mostra o nome do sistema, o botão “Ler a documentação” e três recursos do sistema.  
> * As cores do site foram personalizadas.  
> * A página “Sobre” e o post “Versão 1.0 publicada” estão acessíveis pelo menu.  
> * *Um commit foi feito e enviado com git push:* git add . e git commit \-m "Personaliza página inicial, blog e cores".

## **Parte 6: Build e publicação no GitHub Pages**

A publicação será automática: a cada git push na branch main, o GitHub Actions gera o build e publica o site no GitHub Pages. É o ciclo *Docs as Code* completo.

### **6.1 Teste o build localmente**

Pare o servidor de desenvolvimento (**Ctrl \+ C**) e execute:

```sh
npm run buildnpm run serve
```

O build gera a pasta build/ e **falha se houver links quebrados**. Corrija todos os erros antes de continuar. O serve abre o resultado final em http\://localhost:3000/docs-meu-sistema/; navegue pelo site e depois encerre com **Ctrl \+ C**.

A pasta build/ já está no .gitignore e não deve ir para o repositório: quem gera o build na publicação é o GitHub Actions.

### **6.2 Ative o GitHub Pages com GitHub Actions**

No repositório, acesse **Settings \> Pages** e, em **Build and deployment \> Source**, selecione **GitHub Actions**.

### **6.3 Crie o workflow de publicação**

No *Explorer* do VS Code, clique em **New File** e digite .github/workflows/deploy.yml (o VS Code cria as pastas automaticamente). Cole o conteúdo abaixo, adaptado da [documentação oficial de deploy](https://docusaurus.io/docs/deployment):

```
name: Deploy to GitHub Pageson:  push:    branches:      - mainjobs:  build:    name: Build Docusaurus    runs-on: ubuntu-latest    steps:      - uses: actions/checkout@v4        with:          fetch-depth: 0      - uses: actions/setup-node@v4        with:          node-version: lts/*          cache: npm      - name: Install dependencies        run: npm ci      - name: Build website        run: npm run build      - name: Upload Build Artifact        uses: actions/upload-pages-artifact@v3        with:          path: build  deploy:    name: Deploy to GitHub Pages    needs: build    permissions:      pages: write      id-token: write    environment:      name: github-pages      url: ${{ steps.deployment.outputs.page_url }}    runs-on: ubuntu-latest    steps:      - name: Deploy to GitHub Pages        id: deployment        uses: actions/deploy-pages@v4
```

O job build instala as dependências exatas do package-lock.json (npm ci) e gera o site; o job deploy publica a pasta build/ no GitHub Pages.

### **6.4 Publique**

```sh
git add .git commit -m "Adiciona workflow de publicação no GitHub Pages"git push
```

Abra a aba **Actions** do repositório e acompanhe a execução, que leva de 2 a 4 minutos. Quando os dois jobs ficarem verdes, o site estará em:

https\://\<usuario\>.github.io/docs-meu-sistema/

A partir de agora, qualquer alteração enviada com git push republica o site automaticamente.

### **Checkpoint 6**

> * npm run build termina sem erros no computador local.  
> * O workflow aparece com sucesso (verde) na aba **Actions**.  
> * O site abre no endereço do GitHub Pages com estilos, imagens, abas e diagrama funcionando.  
> * O link “Editar esta página” leva ao arquivo correto no GitHub.

## **Entrega e avaliação**

### **O que entregar**

> 1. Link do **site publicado** (https\://\<usuario\>.github.io/\<repositorio\>/).  
> 2. Link do **repositório** no GitHub.  
> 3. Um parágrafo de **reflexão** (5 a 10 linhas): quais vantagens e limitações você percebeu na abordagem *Docs as Code* em comparação com documentar em um editor de texto ou wiki?

Informe o nome dos dois integrantes na entrega. O histórico do repositório deve mostrar *commits* feitos pelos dois integrantes.

| Critério | O que será verificado | Pontos |
| :---- | :---- | :---- |
| Publicação | Site acessível no GitHub Pages, com estilos e sem páginas quebradas; workflow executando com sucesso | 2,0 |
| Configuração | Título, tagline, idioma pt-BR, navbar, rodapé, cores e link “Editar esta página” personalizados | 2,0 |
| Estrutura | ≥ 5 páginas em ≥ 2 categorias, ordem coerente, páginas-índice e ≥ 3 links internos | 2,0 |
| Recursos de Markdown/MDX | Admonitions (≥ 3 tipos), código com título e destaque, abas, tabela, imagem e diagrama Mermaid | 2,0 |
| Página inicial, “Sobre” e blog | Página inicial adaptada, página “Sobre” e post de lançamento com autor | 1,0 |
| Versionamento e reflexão | *Commits* frequentes, com mensagens descritivas, feitos pelos dois integrantes; reflexão entregue | 1,0 |
| **Total** |  | **10,0** |

## **Solução de problemas comuns**

A maioria dos erros vem do ambiente (PATH, permissões) ou do baseUrl. Consulte a tabela antes de pedir ajuda.

| Sintoma | Causa provável | Solução |
| :---- | :---- | :---- |
| npm ou node “command not found” no Git Bash (Windows) | VS Code aberto antes da instalação do Node | Feche todas as janelas do VS Code e abra novamente; se persistir, reinstale o Node marcando *Add to PATH* |
| nvm: command not found (Ubuntu) | Terminal aberto antes da instalação do nvm | Feche e reabra o terminal ou execute source \~/.bashrc |
| Erro de versão mínima do Node | Node anterior à versão 20 | Instale a versão LTS do Node.js |
| “Something is already running on port 3000” | Outro servidor ainda em execução | Encerre o outro terminal ou use npm run start \-- \--port 3001 |
| Build falha com *broken links* | Link para página inexistente ou renomeada | Leia a mensagem: ela indica a página de origem e o link; corrija o caminho do arquivo |
| Erro de MDX *"Could not parse expression"* ou *"Unexpected character"* | Uso de {, } ou \< no texto, que o MDX interpreta como código | Coloque o trecho entre crases ou escape com barra invertida (\\{, \\\<) |
| Abas não aparecem ou o código sai cru dentro delas | Falta de linha em branco ao redor do bloco de código dentro de TabItem | Inclua linhas em branco antes e depois de cada bloco |
| Diagrama Mermaid aparece como texto | Tema não instalado ou configuração ausente | Revise o passo 4.7 e reinicie o servidor |
| Site publicado sem estilos ou com “Your Docusaurus site did not load properly” | baseUrl diferente do nome do repositório | Corrija baseUrl para /\<repositorio\>/ e faça novo push |
| Workflow falha em npm ci | package-lock.json ausente ou desatualizado | Execute npm install localmente, faça *commit* do package-lock.json e push |
| Workflow falha no job deploy | GitHub Pages não configurado para GitHub Actions | Refaça o passo 6.2 e reexecute o workflow (*Re-run jobs*) |
| git push pede senha e recusa (Ubuntu) | GitHub não aceita senha da conta pelo terminal | Faça o push pelo VS Code (Opção A do passo 1.6) ou use um *Personal Access Token* |
| Comportamento estranho após muitas alterações | Cache do Docusaurus | npm run clear e depois npm run start |
| git pull informa CONFLICT | Os dois integrantes alteraram as mesmas linhas de um arquivo | Abra o arquivo no VS Code, escolha a versão correta (Accept Current, Accept Incoming ou Accept Both), salve e faça commit e push |

## 

## 

## **Referências**

> * [Docusaurus — Installation](https://docusaurus.io/docs/installation): requisitos (Node.js 20 ou superior), comando de criação e estrutura do projeto.  
> * [Docusaurus — Deployment](https://docusaurus.io/docs/deployment): configuração para GitHub Pages e workflow do GitHub Actions.  
> * [Docusaurus — Changelog](https://docusaurus.io/changelog): versões lançadas (linha 3.10 em novembro de 2026).  
> * [Docusaurus — Styling and Layout](https://docusaurus.io/docs/styling-layout): gerador de paleta de cores.  
> * [create-docusaurus — código-fonte da CLI](https://github.com/facebook/docusaurus/blob/main/packages/create-docusaurus/bin/index.js): opções \--javascript e \--package-manager.  
> * [Node.js — Download](https://nodejs.org/pt/download) e [endoflife.date — Node.js](https://endoflife.date/nodejs): versões LTS vigentes.  
> * [nvm — Node Version Manager](https://github.com/nvm-sh/nvm): instalação do Node no Ubuntu.  
> * [Mermaid](https://mermaid.js.org/): sintaxe dos diagramas.

