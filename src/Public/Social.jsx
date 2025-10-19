import React from 'react';
import { FaFacebookF, FaTwitter, FaGooglePlusG,FaLinkedinIn } from "react-icons/fa";

const Social = () => (
  <>
    <div className="social-icons">
      <div className="socialtotal">
        <FaFacebookF />
        <FaTwitter />
        <FaGooglePlusG style={{fontSize:"32px"}}/>
        <FaLinkedinIn />
      </div>
    </div>
  </>
)

export default Social