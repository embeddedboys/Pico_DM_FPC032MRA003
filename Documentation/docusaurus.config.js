const {themes: prismThemes} = require('prism-react-renderer');

const baseUrl = '/Pico_DM_FPC032MRA003/';
const repository = 'https://github.com/embeddedboys/Pico_DM_FPC032MRA003';
const officialSite = 'https://embeddedboys.com';
const forum = 'https://forum.embeddedboys.com';
const logo = 'img/embeddedboys-icon.png';

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'Pico_DM_FPC032MRA003',
  favicon: logo,
  url: 'https://docs.embeddedboys.com',
  baseUrl,
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {format: 'mdx', hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    localeConfigs: {
      zh: {label: '简体中文', htmlLang: 'zh-CN'},
      en: {label: 'English'},
    },
  },
  // Pagefind uses one shared bundle; Docusaurus adds /en/ to its own baseUrl.
  customFields: {searchBaseUrl: baseUrl},
  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.js',
        // Unlike the default excludes, allow the legacy _index.md routes.
        exclude: ['**/_*/**', '**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**'],
        editUrl: `${repository}/edit/main/Documentation/`,
        editLocalizedFiles: true,
      },
      blog: false,
      pages: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'embeddedboys',
      logo: {alt: '', src: logo},
      items: [
        {to: '/', label: '首页', position: 'left'},
        {href: `${officialSite}/products/`, label: '产品中心', position: 'left'},
        {href: `${officialSite}/uploads/`, label: '下载中心', position: 'left'},
        {href: forum, label: '在线论坛', position: 'right'},
        {href: repository, label: 'GitHub', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '资源',
          items: [
            {label: '产品中心', href: `${officialSite}/products/`},
            {label: '下载中心', href: `${officialSite}/uploads/`},
            {label: '文档站', href: 'https://docs.embeddedboys.com/'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: '官方论坛', href: forum},
            {label: 'GitHub', href: repository},
          ],
        },
        {
          title: '关注我们',
          items: [{label: 'BiliBili', href: 'https://space.bilibili.com/1380422187'}],
        },
      ],
      copyright: 'Copyright © 2024 embeddedboys developers',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'c', 'cmake'],
    },
  },
};
