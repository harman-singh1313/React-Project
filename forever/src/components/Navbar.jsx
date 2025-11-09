import { useState } from "react";
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
const Navbar = () => {
    const [show, setShow] = useState(false)

  return (
        <>
      <nav className="navbar navbar-expand-lg bg-white p-0">
        <div className="container border-bottom border-1 p-0">
          {/* Logo */}
          <Link to="/" className="navbar-brand fs-3 d-flex align-items-center">
            <img src={assets.logo} alt="logo" className="img-fluid" />
          </Link>

          {/* Right icons */}
          <div className="d-flex align-items-center order-lg-2 ms-auto me-4 me-lg-0">

       
            <i className={!show?`fa-solid fa-magnifying-glass mx-2 my-auto${!show}`:"d-none"} onClick={() => setShow(!show?"d-none":"d-block")}></i>
  
  



            <div className="dropdown ms-2 my-auto">
              <div data-bs-toggle='dropdown' role="button">
                <i className="fa-solid fa-user text-dark"></i>
              </div>
              <div className="dropdown-menu dropdown-menu-end ps-2">
                <div className="d-flex flex-column">
                  <Link className="dorpdown-item text-dark text-decoration-none mt-1" to='/Signup'><span className="text-dark"><i className="fa-solid fa-user-plus me-1"></i></span>Signup</Link>
                  <Link className="dorpdown-item text-dark text-decoration-none mt-1" to='/signin'><span><i className="fa-solid fa-right-to-bracket me-2"></i></span>Login</Link>
                  <Link className="dorpdown-item text-dark text-decoration-none mt-1" to='/myorder'><span><i className="fa-solid fa-cart-shopping me-1"></i></span>MyOrder</Link>
                  <Link className="dorpdown-item text-dark text-decoration-none mt-1" to='/logout'><span><i className="fa-solid fa-right-from-bracket me-1"></i></span> Logout</Link>
                </div>
              </div>
            </div>


            <Link to='/cart' className="text-dark mx-2 my-auto pt-3 position-relative">
              <i className="fa-solid fa-cart-shopping "></i>
              <p>
                <span className="position-absolute top-1 start-100 translate-middle badge rounded-pill bg-danger">
                  0
                  <span className="visually-hidden">unread messages</span>
                </span>
              </p>
            </Link>
          </div>

          {/* Toggle Button */}
          <button className="navbar-toggler order-lg-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarbtn" aria-controls="navbarbtn" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon "><i class="fa-solid fa-bars"></i></span>
          </button>

          {/* Nav Links */}
          <div className="collapse navbar-collapse justify-content-center order-lg-1" id="navbarbtn">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link fs-6 text-dark " to="/">
                  HOME
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-6 text-dark" to="/collection">
                  COLLECTION
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-6 text-dark" to="/about">
                  ABOUT
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-6 text-dark" to="/contact">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container p-0 bg-light border-1 border-bottom">
        <div className="row ">
          
          <div className="col-12">
            <div className={show?"row justify-content-center":"d-none"}>

            <div className= "col-8 d-block d-flex my-3 border border-2 rounded-pill py-2">
            <input type="text" name="search" id="search" className="border-0 border flex-grow-1 bg-light" placeholder="Enter your item" />
            <i className="fa-solid fa-magnifying-glass my-auto"></i>
          </div>

          <div className="col-1 my-auto">
                  <i className="fa-solid fa-xmark my-auto" onClick={()=>setShow(!show)}></i>
          </div>
            </div>
          </div>
        </div>
      </div>
    </>


  )
}

export default Navbar