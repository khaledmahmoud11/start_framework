import React from 'react'
import { NavLink } from 'react-router-dom';
import { useEffect } from "react";
import "../../media/media.css"

export default function Navbar() {
    useEffect(() => {
    function changePdding(){
      const navbar = document.querySelector(".navbar");
      if (window.scrollY > 50) { 
        navbar.classList.replace("py-4","py-2");
      } else {
        navbar.classList.replace("py-2","py-4");
      }
    };
    window.addEventListener("scroll", changePdding);
    }, []);
  return (
    <>
      <nav className="navbar navbar-expand-lg py-4 position-fixed top-0 start-0 end-0">
        <div className="container">
          <a className="navbar-brand text-white fs-xs-25 lh-xs-37 fs-sm-27 lh-sm-40 fs-md-30 lh-md-40 fs-lg-32 lh-lg-48 fw-bold text-uppercase" href='/'>Start Framework</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mb-lg-0 ms-auto">
              <li className="nav-item me-3"> 
                <NavLink className="nav-link text-white fw-bold text-uppercase rounded-3 p-2 " aria-current="page" to="/about">About</NavLink>
              </li>
              <li className="nav-item me-3">
                <NavLink className="nav-link text-white fw-bold text-uppercase rounded-3 p-2 " to="/portfolio">Portfolio</NavLink>
              </li>
              <li className="nav-item me-3">
                <NavLink className="nav-link text-white fw-bold text-uppercase rounded-3 p-2 " to="/contact">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

    </>
  )
}
