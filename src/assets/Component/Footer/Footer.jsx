import React from 'react'

export default function Footer() {
    return (
        <>
        <div className="footer text-white">
                <div className="container">
                <div className='py-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-5'>
                    <div className='footer_item text-center'>
                        <h3 className='fs-xs-23 lh-xs-28 fs-sm-25 lh-sm-30 fs-md-26 lh-md-32 fs-lg-27 lh-lg-33 fw-medium'>LOCATION</h3>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>
                    <div className='footer_item text-center'>
                        <h3 className='fs-xs-23 lh-xs-28 fs-sm-25 lh-sm-30 fs-md-26 lh-md-32 fs-lg-27 lh-lg-33 fw-medium'>AROUND THE WEB</h3>
                        <div className='d-flex gap-3 justify-content-center'>
                            <span href="#" className="text-white fs-6 border border-1 border-white rounded-circle p-2"> <i className="fa-brands fa-facebook"></i> </span>
                            <span href="#" className="text-white fs-6 border border-1 border-white rounded-circle p-2"> <i className="fa-brands fa-twitter"></i> </span>
                            <span href="#" className="text-white fs-6 border border-1 border-white rounded-circle p-2"> <i className="fa-brands fa-linkedin"></i> </span>
                            <span href="#" className="text-white fs-6 border border-1 border-white rounded-circle p-2"> <i className="fa-solid fa-globe"></i> </span>
                        </div>
                    </div>
                    <div className='footer_item text-center'>
                        <h3 className='fs-xs-23 lh-xs-28 fs-sm-25 lh-sm-30 fs-md-26 lh-md-32 fs-lg-27 lh-lg-33 fw-medium'>ABOUT FREELANCER</h3>
                        <p className='text-center'>Freelance is a free to use, <br></br> licensed Bootstrap theme created by Route</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='copy_right py-2 d-flex align-items-center justify-content-center d text-center py-3'>
            <p className=' text-white w-100'>Copyright © Your Website 2021</p>
        </div>
        </>
    )
}
