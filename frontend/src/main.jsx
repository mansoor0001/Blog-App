import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BlogProvider from './context/BlogProvider.jsx'
import toast, { Toaster } from 'react-hot-toast';
import { BrowserRouter } from "react-router-dom"
import AuthProvider from './context/authcontext/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BlogProvider>
          <Toaster
            toastOptions={{
              style: {
                fontSize: '15px', // Adjust to desired size
              },
            }}
          />
          <App />
        </BlogProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode >,
)
