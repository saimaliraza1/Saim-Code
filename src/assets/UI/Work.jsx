import React from 'react';
import { RiDashboard3Fill } from "react-icons/ri";
import { FaComments, FaCubes } from "react-icons/fa";

const Work = () => {
  return (
    <>
    <div id="work-section">
      <div className="worktop">
        <h1>Why work with us?</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
      </div>
      <div className="workbottom">
        <div className="Design, cdr">
          <RiDashboard3Fill style={{color:"#FF9800", fontSize:"50px"}}/>
          <h1>Design</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
        <div className="Feedback, cdr">
          <FaComments style={{color:"#00BCD4", fontSize:"50px"}}/>
          <h1>Feedback</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
        <div className="Execution, cdr">
          <FaCubes style={{color:"#F44336", fontSize:"50px"}}/>
          <h1>Execution</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda deleniti hic.</p>
        </div>
      </div>
    </div>
    </>
  )
}

export default Work