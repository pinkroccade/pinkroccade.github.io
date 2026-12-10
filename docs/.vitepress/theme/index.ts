import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style/fonts.css'
import './style/vars.css'
import './style/custom.css'
import './style/projects.css'
import ProjectGrid from './components/ProjectGrid.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ProjectGrid', ProjectGrid)
  }
} satisfies Theme
