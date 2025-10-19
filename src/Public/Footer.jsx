import React from 'react';
import { FaRegPaperPlane, FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

const Footer = () => {
  return (
    <>
      <div id="footer">
        <div id="footer-total">
          <div className="project-top" style={{paddingTop:"90px", marginTop:"0"}}>
            <h1 style={{color:"white"}}>Contact Us</h1>
            <p style={{color:"white"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, error amet numquam iure provident voluptate esse quasi, veritatis totam voluptas nostrum quisquam eum porro a pariatur accusamus veniam.</p>
          </div>
          <div className="contact-section">
            <div className="contact-total">
              <div className="contact-left">
                <div className="namail">
                  <input className='Name' type="text" placeholder='Your name' />
                  <input className='Name' type="email" placeholder='Your email' />
                </div>
                <input className='subject' type="text" placeholder='Subject' />
                <textarea className='message' name="Your message" placeholder='Your Message'></textarea>
                <button className='sendbtn'>
                  <p>
                    <FaRegPaperPlane />
                  </p>
                  SEND
                </button>
              </div>
              <div className="contact-right">
                <FaLocationDot className='con-icon'/>
                <p>140, City Center, New York, U.S.A</p>
                <FaPhoneAlt className='con-icon'/>
                <p>+ 01 234 567 89</p>
                <IoMdMail className='con-icon' style={{fontSize:"38px"}}/>
                <p>contact@company.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer