import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css' // Tailwind CSS ki main file

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Router ko yahan wrap karna zaroori hai taake navigation pure project mein chale */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)