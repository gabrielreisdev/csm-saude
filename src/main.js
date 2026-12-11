import { createApp } from 'vue'
import BirusUI, { registerBirusPalette, initBirusTheme, hexToHslChannels } from 'birus-ui'
import App from './App.vue'
import router from './router'
import './style.css'

registerBirusPalette('csm-saude', {
  name: 'CSM Saúde',
  description: 'Identidade visual oficial CSM Saúde (#0D3B66 / #2484D6 / #072642)',
  swatchHex: '#0D3B66',
  light: {
    bg: hexToHslChannels('#FFFFFF'),
    fg: hexToHslChannels('#0B1F33'),
    surface: hexToHslChannels('#F6F9FC'),
    surfaceHover: hexToHslChannels('#EAF2F8'),
    card: hexToHslChannels('#FFFFFF'),
    cardFg: hexToHslChannels('#0B1F33'),
    popover: hexToHslChannels('#FFFFFF'),
    popoverFg: hexToHslChannels('#0B1F33'),
    primary: hexToHslChannels('#0D3B66'),
    primaryFg: hexToHslChannels('#FFFFFF'),
    secondary: hexToHslChannels('#F6F9FC'),
    secondaryFg: hexToHslChannels('#0D3B66'),
    muted: hexToHslChannels('#F1F5F9'),
    mutedFg: hexToHslChannels('#52657A'),
    accent: hexToHslChannels('#EAF2F8'),
    accentFg: hexToHslChannels('#0D3B66'),
    info: hexToHslChannels('#2484D6'),
    infoFg: hexToHslChannels('#FFFFFF'),
    success: hexToHslChannels('#0EA5A4'),
    successFg: hexToHslChannels('#FFFFFF'),
    border: hexToHslChannels('#E2EAF2'),
    input: hexToHslChannels('#CBD8E6'),
    ring: hexToHslChannels('#2484D6'),
  },
  dark: {
    bg: hexToHslChannels('#072642'),
    fg: hexToHslChannels('#FFFFFF'),
    surface: hexToHslChannels('#0D3B66'),
    surfaceHover: hexToHslChannels('#13466D'),
    card: hexToHslChannels('#0D3B66'),
    cardFg: hexToHslChannels('#FFFFFF'),
    popover: hexToHslChannels('#0D3B66'),
    popoverFg: hexToHslChannels('#FFFFFF'),
    primary: hexToHslChannels('#2484D6'),
    primaryFg: hexToHslChannels('#FFFFFF'),
    ring: hexToHslChannels('#2484D6'),
  },
})

initBirusTheme({
  palette: 'csm-saude',
  mode: 'light',
  radius: 'lg',
})

const app = createApp(App)
app.use(BirusUI)
app.use(router)
app.mount('#app')
