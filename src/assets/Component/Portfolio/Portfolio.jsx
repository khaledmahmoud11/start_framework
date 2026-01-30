import { useEffect } from 'react';
import house_photo from '../../images/poert1.png'
import cake_photo from '../../images/port2.png'
import circus_photo from '../../images/port3.png'


export default function Portfolio() {  
  useEffect(() => {
    document.title = "Profolio";
  }, []);
  
  useEffect(() => {
  const popups = document.querySelectorAll(".pop_up");
  const deletePopup = (e) => {
    if (e.target.classList.contains("pop_up")) {
      e.target.classList.replace("d-flex", "hidden");
    }
  };
  popups.forEach(popup => {
    popup.addEventListener("click", deletePopup);
  });

}, []);


  function changeSrcHouse(){
    let pop_up_1=document.querySelector(".pop_up.one");
    pop_up_1.classList.replace("hidden","d-flex");
  }
  function changeSrcCake(){
    let pop_up_2=document.querySelector(".pop_up.two");
    pop_up_2.classList.replace("hidden","d-flex");
  }
  function changeSrcCircus(){
    let pop_up_3=document.querySelector(".pop_up.three");
    pop_up_3.classList.replace("hidden","d-flex");
  }
  return (
    <>
      <div className="pop_up one position-fixed top-0 start-0 bottom-0 end-0 bg-opacity-50 bg-secondary hidden z-3 justify-content-center align-items-center ">
        <img src={house_photo} alt="house_photo" className='w-50 object-fit-cover rounded-3' />
      </div>
      <div className="pop_up two position-fixed top-0 start-0 bottom-0 end-0 bg-opacity-50 bg-secondary hidden z-3 justify-content-center align-items-center ">
        <img src={cake_photo} alt="house_photo" className='w-50 object-fit-cover rounded-3' />
      </div>
      <div className="pop_up three position-fixed top-0 start-0 bottom-0 end-0 bg-opacity-50 bg-secondary hidden z-3 justify-content-center align-items-center ">
        <img src={circus_photo} alt="house_photo" className='w-50 object-fit-cover rounded-3' />
      </div>


      <div className="text-center py-4">
        <h1 className="fw-bold mb-0 py-2 text-main text-uppercase">portfolio component</h1>
        <div className="d-flex align-items-center gap-3 justify-content-center">
          <div className="line bg-main" />
          <div className="fs-5 text-main"><i className="fa-solid fa-star" /></div>
          <div className="line bg-main" />
        </div>
        <div className="container">
          <div className="row g-3 
          ">
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcHouse()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={house_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcCake()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={cake_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcCircus()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={circus_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcHouse()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={house_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcCake()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={cake_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 position-relative" onClick={()=>changeSrcHouse()}>
              <div className="inner w-100 position-relative card">
                  <div className="overlay_plus position-absolute bg_original top-0 start-0 bottom-0 top-0 w-100 d-flex justify-content-center align-items-center rounded-3 opacity-0">
                    <i className="fa-solid fa-plus fs-1 text-white"></i>
                  </div>
                <img src={circus_photo} alt="house_photo" className='w-100 object-fit-cover rounded-3' />
              </div>
            </div>

          </div>
        </div>
      </div>

    </>
  )
}
