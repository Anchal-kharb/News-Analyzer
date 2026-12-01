import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { SavedProvider } from './context/SavedContext.jsx'
import { FilterProvider } from './context/FilterContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <FilterProvider>
          <SavedProvider>
            <App />
          </SavedProvider>
        </FilterProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
)
