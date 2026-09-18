// import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Shop from './pages/Shop'
import Contact from './pages/Contact/Contact'

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      children: [
        {path: "/", element: <Home/>},
        {path: "/about-me", element: <About/> },
        {path: "/contact", element: <Contact/>},
        {path: "/shop", element: <Shop/>}
      ]
    }
  ]);

  return <RouterProvider router={router}/>
}

export default App
