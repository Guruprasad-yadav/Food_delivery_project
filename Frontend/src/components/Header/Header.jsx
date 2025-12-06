import React from 'react'
import "./Header.css"
const Header = () => {
  return (
    <div className='header' id="header">
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>Choose from a diverse menu featuring sizzling starters, hearty mains, and decadent desserts, all crafted with the finest ingredients. Whether you crave comfort food or gourmet flavors, we’ve got something special waiting just for you.</p>
        <button>View Menu</button>
      </div>
    </div>
  )
}

export default Header
