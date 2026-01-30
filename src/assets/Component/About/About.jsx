import React from 'react'
import { useEffect } from "react";

export default function About() {
      useEffect(() => {
      document.title = "About";
    }, []);
  return (
      <div className='text-center bg_original py-5 about d-flex justify-content-center align-items-center'>
        <div className="container">
          <h1 className='fw-bold mb-0 py-2 text-white text-uppercase'>about component</h1>
          <div className='d-flex align-items-center gap-3 justify-content-center'>
            <div className='line bg-white'></div>
            <div className='fs-5 text-white'><i class="fa-solid fa-star"></i></div>
            <div className='line bg-white'></div>
          </div>
          <div className='row g-3 my-3 w-100'>
            <div className='col-12 col-md-6 text-start text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</div>
            <div className='col-12 col-md-6 text-start text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</div>
          </div>
      </div>
    </div>
  )
}
