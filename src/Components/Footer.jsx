import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaPhoneSquare } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";







function Footer() {
  return (
    <div style={{backgroundColor:"blue",paddingBottom:'20px'}}>
     <center>
      <i><h3 style={{color:"white",padding:"30px",marginTop:'50px',marginBottom:'0px'}}>Contact Us</h3></i>
      <p style={{color:'white',paddingTop:'0px'}}> <CiMail />  resumebuilder@gmail.com</p>
      <p style={{color:'white'}}><FaPhoneSquare /> 9025679120</p>
      <h6 style={{color:'white',padding:'0px'}}> Connect With Us</h6>
      <p style={{color:'white'}}><FaWhatsappSquare /> <FaInstagramSquare /> <FaLinkedin /></p>
      <i style={{color:'white',fontSize:'12px'}}>Designed & Build With <i style={{color:'red'}}><FaHeart /></i> Using REACT</i>
     </center>


      
    </div>

  )
}

export default Footer
