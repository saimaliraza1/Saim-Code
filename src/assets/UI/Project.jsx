import React from 'react';
import { FaBook } from "react-icons/fa";
import { IoCodeSlash } from "react-icons/io5";
import { FaRegMoneyBillAlt, FaChartBar, FaMusic } from "react-icons/fa";
import { BsEmojiSmile } from "react-icons/bs";

const Project = () => {
  return (
    <>
    <div id="projects-section">
      <div className="project-top">
        <h1>Our Best Projects</h1>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>
      <div className="project-bottom">
        <div className="prj-left">
        <img src="project-1.jpg" alt="image" />
        </div>
        <div className="prj-right">
          <div className="ETF">
          <FaBook style={{fontSize:"50px", color:"#00BCD4"}}/>
          <div className="book, pj">
            <h1>Education</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
          <div className="ETF, margin">
          <IoCodeSlash style={{fontSize:"60px", color:"#F44336"}} />
          <div className="Technology, pj">
            <h1>Technology</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
          <div className="ETF">
          <FaRegMoneyBillAlt style={{fontSize:"60px", color:"#673AB7"}}/>
          <div className="Finance, pj">
            <h1>Finance</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
        </div>
       </div>
      <div className="line">
      </div>
    </div>
    <div className="downprj">
    <div className="project-bottom">
        <div className="prj-right">
          <div className="ETF">
          <FaChartBar style={{fontSize:"50px", color:"#3F51B5"}}/>
          <div className="book, pj">
            <h1>Marketing</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
          <div className="ETF, margin">
          <FaMusic style={{fontSize:"60px", color:"#E91E68"}} />
          <div className="Technology, pj">
            <h1>Entertainment</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
          <div className="ETF">
          <BsEmojiSmile style={{fontSize:"60px", color:"#2F9EF3"}}/>
          <div className="Finance, pj">
            <h1>Communication</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
          </div>
          </div>
        </div>
        <div className="prj-left">
        <img src="project-2.jpg" alt="image" />
        </div>
       </div>
    </div>
    </>
  )
}

export default Project