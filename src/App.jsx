import './App.css'
import "./assets/media/media.css"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Layout from './assets/Component/Layout/Layout.jsx';
import Home from './assets/Component/Home/Home.jsx';
import About from './assets/Component/About/About.jsx';
import Portfolio from './assets/Component/Portfolio/Portfolio.jsx';
import Contact from './assets/Component/Contact/Contact.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom";


export default function App() {

  let routes= createBrowserRouter([{
    path:"/",element:<Layout /> , children:[
      {index:true,element:<Home />},
      {path:"about",element:<About />},
      {path:"portfolio",element:<Portfolio />},
      {path:"contact",element:<Contact />}
    ]}
  ])

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}
