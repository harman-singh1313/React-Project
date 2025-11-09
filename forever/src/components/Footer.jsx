import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (

    <>

      <div className="container p-0 mt-5 pt-5">
        <div className="row border-bottom border-1">
          <div className="col-lg-8">
            <img src={assets.logo} alt="" className='img-fluid' />
            <p className="pe-5 ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio culpa consectetur, maxime neque sit sint officiis quas aliquam recusandae voluptatum dolorum. Perspiciatis incidunt harum rem, adipisci dicta tempora deleniti consectetur!</p>
          </div>

          <div className="col-lg-2">
            <p className='fw-semibold'>COMPANY</p>
            <ul className=' list-unstyled'>
              <li> <Link className='text-decoration-none text-dark fw-bold' to='/'>Home </Link> </li>

              <li> <Link className='text-decoration-none text-dark fw-bold' to='/About'>About Us </Link> </li>

              <li> <Link className='text-decoration-none text-dark fw-bold' to='/delivery'> Delivery</Link> </li>

              <li> <Link className='text-decoration-none text-dark fw-bold' to='/privacy'>Privacy Policy </Link> </li>
            </ul>


          </div>

          <div className="col-lg-2">
            <p className='fw-semibold'> GET IN TOUCH</p>
            <p>+1-123-456-789</p>
            <p>ramgarhia@gmail.com</p>
          </div>
        </div>


        <div className="col-12">
          <p className='text-center mt-4' >                    Copyright 2024 © GreatStack.dev - All Right Reserved.
          </p>
        </div>

      </div>
    </>
  )
}

export default Footer