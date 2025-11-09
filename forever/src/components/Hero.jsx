import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
// fragments
    <>
        <div className="container ">
            <div className="row ">
                <div className="col-6 d-flex flex-column  justify-content-center align-items-center border">
                    <p>_____OUR BESTSELLERS</p>

                    <h1 className='pb-2'>
                        Latest Arrivals
                    </h1>

                    <p>
                        SHOP NOW_____
                    </p>
                </div>
                <div className="col-6  p-0">
                    <img src={assets.header_img} alt="" className='img-fluid' />
                </div>
            </div>
        </div>
    </>
)
}

export default Hero

