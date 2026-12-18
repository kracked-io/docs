// @ts-check
import { themes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Kracked Docs',
  tagline: 'Make maps and mods for Kracked',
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
          { href: 'https://kracked.io', label: 'Play', position: 'right' },
          { href: 'https://github.com/kracked-io/docs', label: 'GitHub', position: 'right' }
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
              { label: 'Docs on GitHub', href: 'https://github.com/kracked-io/docs' }
            ]
          }
        ],
        copyright: `© ${new Date().getFullYear()} Kracked`
      },
      prism: { theme: themes.github, darkTheme: { ...themes.oneDark, plain: { color: '#d4d6d9', backgroundColor: '#0b0c0d' } } }
    })
};

export default config;
