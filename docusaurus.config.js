// @ts-check
import { themes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Kracked Docs',
  tagline: 'Make games and mods for Kracked',
  favicon: 'img/logo.webp',
  future: { v4: true },
  url: 'https://docs.kracked.io',
  baseUrl: '/',
  organizationName: 'kracked-io',
  projectName: 'docs',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/kracked-io/docs/edit/main/'
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' }
      })
    ]
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      { hashed: true, docsRouteBasePath: '/', indexBlog: false, highlightSearchTermsOnTargetPage: true, explicitSearchResultPath: true }
    ]
  ],
  plugins: [
    [
      'docusaurus-plugin-llms',
      {
        title: 'Kracked Docs',
        description: 'How to make games and mods for Kracked, a free browser FPS, in Kracked Studio, its editor in the browser.',
        rootContent: 'Every page is also served as Markdown: add .md to its URL. llms-full.txt holds all pages in one file. To drive the editor yourself, start with the AI agents section.',
        generateMarkdownFiles: true,
        excludeImports: true,
        removeDuplicateHeadings: true,
        includeOrder: ['start.md', 'editor/index.md', 'editor/*.md', 'mods/index.md', 'mods/*.md', 'scripting.md', 'ai/index.md', 'ai/*.md']
      }
    ]
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'dark', disableSwitch: true },
      navbar: {
        title: 'Kracked',
        items: [
          { to: '/start', label: 'Get started', position: 'left' },
          { to: '/editor', label: 'Editor', position: 'left' },
          { to: '/mods', label: 'Mods', position: 'left' },
          { to: '/scripting', label: 'Scripting', position: 'left' },
          { to: '/ai', label: 'AI agents', position: 'left' },
          { type: 'search', position: 'right' },
          { href: 'https://kracked.io', html: 'Play', position: 'right', className: 'nav-play' },
          { href: 'https://github.com/kracked-io/docs', position: 'right', className: 'nav-icon nav-icon--github', 'aria-label': 'GitHub repository' }
        ]
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Get started', to: '/start' },
              { label: 'Editor', to: '/editor' },
              { label: 'Mods', to: '/mods' },
              { label: 'Scripting', to: '/scripting' },
              { label: 'AI agents', to: '/ai' }
            ]
          },
          {
            title: 'Kracked',
            items: [
              { label: 'Play', href: 'https://kracked.io' },
              { label: 'Editor', href: 'https://kracked.io/editor.html' },
              { label: 'Docs on GitHub', href: 'https://github.com/kracked-io/docs' },
              { label: 'llms.txt', href: 'https://docs.kracked.io/llms.txt' }
            ]
          }
        ],
        copyright: `© ${new Date().getFullYear()} Kracked`
      },
      prism: { theme: themes.github, darkTheme: { ...themes.oneDark, plain: { color: '#d4d6d9', backgroundColor: '#0b0c0d' } } }
    })
};

export default config;
