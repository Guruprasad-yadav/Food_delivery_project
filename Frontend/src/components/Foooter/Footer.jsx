import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id="footer">
      <div className="div footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt=""/>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque nisi cupiditate repudiandae id? Ullam sapiente dolorum sed eligendi assumenda, similique, sunt enim impedit, ut beatae reprehenderit. Repellat vero quas magnam!</p>
            <div className='footer-social-icons'>
                <img src={assets.facebook_icon} alt=""/>
                <img src={assets.twitter_icon} alt=""/>
                <img src={assets.linkedin_icon} alt=""/>
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>Get in touch</h2>
            <ul>
                <li>+91-8080939091</li>
                <li>tomato@gmail.com</li>
            </ul>
        </div>
      </div>
    <hr></hr>
    <p className='footer-copyright'>Copyright 2024 act tomato.com -All right Reserved.</p>
    </div>
  )
}

export default Footer
