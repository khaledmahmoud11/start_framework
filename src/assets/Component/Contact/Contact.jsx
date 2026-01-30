import React from 'react'
import { useEffect } from "react";

export default function Contact() {
    useEffect(() => {
      document.title = "Contact";
    }, []);
  return (
    <div className=''>
      <div className="text-center">
        <h1 className='fw-bold mb-0 py-2 text-main text-uppercase'>about component</h1>
        <div className='d-flex align-items-center gap-3 justify-content-center'>
          <div className='line bg-main'></div>
          <div className='fs-5 text-main'><i class="fa-solid fa-star"></i></div>
          <div className='line bg-main'></div>
        </div>
      </div>

      <div className='w-100 py-4 row justify-content-center'>
        <form action="" className='col-md-6 px-4'>
          <div className="input position-relative">
            <input id='UserName' className=' mb-4 border-bottom border-1 w-100 py-3 px-2' type="text" placeholder='UserName'/>
            <label htmlFor="UserName" className='text-second'>UserName:</label>
          </div>
          <div className="input position-relative">
            <input id='UserAge' className='mb-4 border-bottom border-1 w-100 py-3 px-2' type="text" placeholder='UserAge'/>
            <label htmlFor="UserAge" className='text-second'>UserAge:</label>
          </div>
          <div className="input position-relative">
            <input id='UserEmail' className='mb-4 border-bottom border-1 w-100 py-3 px-2' type="text" placeholder='UserEmail'/>
            <label htmlFor="UserEmail" className='text-second'>UserEmail:</label>
          </div>
          <div className="input position-relative">
            <input id='UsePassword' className='mb-4 border-bottom border-1 w-100 py-3 px-2' type="text" placeholder='UsePassword'/>
            <label htmlFor="UsePassword" className='text-second'>UsePassword:</label>
          </div>
          <div className='text-start'>
            <button type='button' className='bg_original text-white p-2 border-0 rounded-3'>Send Message</button>
          </div>
        </form>
      </div>
    </div>
  )
}
