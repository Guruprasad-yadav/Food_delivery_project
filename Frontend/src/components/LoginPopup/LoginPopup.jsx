import React, { useEffect, useState } from 'react'
import './Loginpopup.css'
import { assets } from '../../assets/assets'

const Loginpopup = ({ setShowLogin }) => {
  let [currstate, setcurrstate] = useState("Sign up")

  // Disable scrolling when popup opens
  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
        <div className='login-popup-title'>
          <h2 className="title">{currstate}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>

        <div className='login-popup-inputs'>
          {currstate === "Login" ? null : (
            <input type="text" placeholder='Your Name' required />
          )}
          <input type="email" placeholder='Email Address' required />
          <input type="password" placeholder='Password' required />
        </div>

        <button>
          {currstate === "Sign up" ? "Create account" : "Login"}
        </button>

        <div className='login-popup-condition'>
          <input type="checkbox" required />
          <p>By Continuing, i agree to the terms of use and & privacy policy.</p>
        </div>

        {currstate === "Login" ?
          <p>Create a new Account?<span onClick={() => setcurrstate("Sign up")}> Click here</span></p>
          :
          <p>Already have an account?<span onClick={() => setcurrstate("Login")}> Login</span></p>
        }

      </form>
    </div>
  );
};

export default Loginpopup;
