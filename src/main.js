import { createApp } from 'vue'
import App from './App.vue'
// Poppins is bundled with the site, so there is no Google Fonts request.
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/poppins/800.css'
import './style.css'

createApp(App).mount('#app')
