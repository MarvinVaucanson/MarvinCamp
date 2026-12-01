import { mount } from 'svelte'
import './app.css'
import './style/extlink.css'
import './style/tier-stairs-map.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
