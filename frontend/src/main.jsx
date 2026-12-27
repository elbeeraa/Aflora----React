import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router';
import App from './App.jsx'

import './styles/reset_base.css'
import './styles/layout.css'
import './styles/styles.css'
//import './styles/acceso.css'
//import './styles/mediaquery.css'

//Se añade BrowserRouter porque Routes lo necesita para el contexto de navegación.   /jardin -> <Jardin></Jardin>
//Lo ponemos aqui porque tiene que envolver toda la aplicación porque toda la aplicación puede utilizar las rutas.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
