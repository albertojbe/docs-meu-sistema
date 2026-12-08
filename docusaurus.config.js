// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sistema de Biblioteca',
  tagline: 'Documentação técnica e guia do usuário',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Endereço final da publicação no GitHub Pages
  url: 'https://albertojbe.github.io',
  baseUrl: '/docs-meu-sistema/',

  // Dono e nome do repositório (devem coincidir com o baseUrl)
  organizationName: 'albertojbe',
  projectName: 'docs-meu-sistema',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  // Habilita diagramas Mermaid em blocos de código ```
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/albertojbe/docs-meu-sistema/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/albertojbe/docs-meu-sistema/tree/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      mermaid: {
        theme: {light: 'neutral', dark: 'forest'},
      },
      navbar: {
        title: 'Sistema de Biblioteca',
        logo: {
          alt: 'Logo do Sistema de Biblioteca',
          src: 'img/logo-biblioteca.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/sobre', label: 'Sobre', position: 'left'},
          {to: '/blog', label: 'Novidades', position: 'left'},
          {
            href: 'https://github.com/albertojbe/docs-meu-sistema',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Visão geral', to: '/docs/intro'},
              {
                label: 'Guia do Usuário',
                to: '/docs/guia-do-usuario/primeiros-passos',
              },
              {label: 'Arquitetura', to: '/docs/arquitetura/visao-geral'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'Novidades', to: '/blog'},
              {label: 'Sobre', to: '/sobre'},
              {
                label: 'GitHub',
                href: 'https://github.com/albertojbe/docs-meu-sistema',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Alberto Cesar — IFAL. Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
