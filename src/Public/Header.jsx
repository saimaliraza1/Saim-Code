import React from 'react';
import { FaPlay } from "react-icons/fa";


const Header = () => {
  return (
    <>
    <section id='nav-hero'>
      <div id="total-header">
        <div className="header-left">
          <h5>Material Landing</h5>
        </div>
        <div className="header-right">
          <li>
            <a href="#">About</a>
            <a href="#">Projects</a>
            <a href="#">Pricing</a>
            <a href="#">Team</a>
            <a href="#">Contact</a>
          </li>
          <button className='btn-1'>Download</button>
        </div>
      </div>
      <div id="hero-section">
        <div className="hero-text">
          <h1>Your Success is Our Mission.</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem repellendus quasi fuga nesciunt dolorum nulla magnam veniam sapiente, fugiat! Commodi sequi non animi ea dolor molestiae iste.</p>
        </div>
        <div className="hero-btns">
          <button className="btn-left">
            <FaPlay />
            <p>VIEW DEMO</p>
          </button>
          <button className="btn-right">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
    </>
  )
}

export default Header