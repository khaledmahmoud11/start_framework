import React from 'react'
import avatar from "../../images/avataaars.svg"
import { useEffect } from 'react';
export default function Home() {
    useEffect(() => {
      document.title = "Home";
    }, []);
    
  return (
    <>
        <div className="text-center bg_original py-3">
          <div>
              <img className='avatar' src={avatar} alt="avatar_image" />
          </div>
          <h1 className='fw-bold mb-0 py-2 text-white text-uppercase'>Start Framework</h1>
          <div className='d-flex align-items-center gap-3 justify-content-center'>
            <div className='line bg-white'></div>
            <div className='fs-5 text-white'><i class="fa-solid fa-star"></i></div>
            <div className='line bg-white'></div>
          </div>
          <p className='text-white mb-0 my-3'>Graphic Artist - Web Designer - Illustrator</p>
        </div>
    </>

  )
}
