import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter ,RouterProvider}from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './page/Home.jsx'
import About from './page/About.jsx'
import Contact from './page/Contact.jsx'
import CreatePost from './page/CreatePost.jsx'

const router = createBrowserRouter([
  {path : '/',
    element:<App/>,
    children:[
      {
        path : '/',
        element:<Home/>
      },
       {
        path : '/about',
        element:<About/>
      },
      {
        path : '/contact',
        element:<Contact/>
      },
      {
        path : '/create',
        element:<CreatePost/>
      },
      {
        path : '/update/:id',
        element:<CreatePost/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
