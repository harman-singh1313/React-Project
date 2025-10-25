import React from 'react'
import { assets } from '../assets/assets'

const ExchangePolicy = () => {
  return (
    <div className="container">
        <div className="row d-flex justify-content-center text-center mt-5 pt-5">
            <div className="col-lg-4 coll-12">
                <img src={assets.exchange_icone} alt="" />
                <p className='fw-bold'>
                    Easy Exchange Policy
                </p>
                <p>
                    We offer hassle free exchange policy
                </p>

            </div>

                   <div className="col-lg-4 coll-12">
                <img src={assets.quality_icon} alt="" />
                <p className='fw-bold'>
                    Easy Exchange Policy
                </p>
                <p>
                    We offer hassle free exchange policy
                </p>

            </div>
                   <div className="col-lg-4 coll-12">
                <img src={assets.support_icon} alt="" />
                <p className='fw-bold'>
                    Easy Exchange Policy
                </p>
                <p>
                    We offer hassle free exchange policy
                </p>

            </div>
          

          
        </div>
    </div>
  )
}

export default ExchangePolicy