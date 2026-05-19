// BrowserRouter kell az oldalak közti navigációhoz
// (route-ok kezeléséhez)
import { BrowserRouter } from 'react-router-dom'

// createRoot indítja el a React alkalmazást
// és berendereli a HTML oldalba
import { createRoot } from 'react-dom/client'

// saját CSS fájl
import './index.css'

// fő React komponens
import App from './App.jsx'

// Bootstrap stílusok importálása
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Megkeresi az index.html-ben a root elemet:
// <div id="root"></div>
//
// Ide rendereli a React alkalmazást
createRoot(document.getElementById('root')).render(

  // BrowserRouter bekapcsolja a route kezelést
  // Ettől működik majd:
  // /hajo/Arizona
  // /denmark
  <BrowserRouter>

    {/* fő komponens */}
    <App />

  </BrowserRouter>,
)