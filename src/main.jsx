import 'material/styles/base';
import 'material/styles/typography';
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router';
import './index.css'
import { initThemeMode } from "./theme";
import { App } from './App.jsx'
initThemeMode();

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App/>
  </BrowserRouter>
)
