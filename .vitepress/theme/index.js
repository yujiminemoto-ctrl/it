import DefaultTheme from 'vitepress/theme'
import PublicationLink from './PublicationLink.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PublicationLink', PublicationLink)
  }
}
