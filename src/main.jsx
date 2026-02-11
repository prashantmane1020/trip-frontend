import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  // 🔴 REMOVED <React.StrictMode> TO STOP DOUBLE API CALLS
  <BrowserRouter>
    <App />
  </BrowserRouter>
)