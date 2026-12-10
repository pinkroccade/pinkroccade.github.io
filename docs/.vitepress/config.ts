import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Pink Community Projecten',
  description: 'Open source software en API-specificaties van PinkRoccade Local Government voor Common Ground.',
  lang: 'nl-NL',
  cleanUrls: true,
  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'Pink Common Ground' },
    siteTitle: false,
    nav: [{ text: 'GitHub', link: 'https://github.com/pinkroccade' }],
    socialLinks: [{ icon: 'github', link: 'https://github.com/pinkroccade' }],
    footer: { copyright: 'PinkRoccade Local Government' }
  }
})
