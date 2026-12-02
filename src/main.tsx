import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { LangProvider } from './i18n'
import { pageTitles } from './content/site'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider titles={pageTitles.home}>
      <App />
    </LangProvider>
  </StrictMode>,
)
