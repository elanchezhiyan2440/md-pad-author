import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import LoginPage from './components/Login.jsx'
import Register from './components/Register.jsx'
import './index.css'
import App from './App.jsx'

const router = createBrowserRouter([
  {
    path:"/login",
    element:<LoginPage></LoginPage>
  },
  {
    path:"/register",
    element:<Register></Register>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
