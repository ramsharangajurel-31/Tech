import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
<nav className="navbar navbar-expand-lg custom-navbar">   
       <div className="container-fluid">

        <Link className="navbar-brand" to="/">Ntechlabs</Link>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-5 me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link " to="/blogs">Blogs</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link " to="/technology">Technology</Link>
            </li>
            

          </ul>

          <form className="d-flex" role="search">
            
            
            <Link className="btn btn-contact" type="submit" to="/contact">
              Contact Us
            </Link>
          </form>

        </div>
      </div>
    </nav>
  )
}

export default NavBar