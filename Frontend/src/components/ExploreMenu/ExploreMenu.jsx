import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore our menu</h1>
      <p className='expore-menu-text'>Choose from a diverse menu featuring sizzling starters, hearty mains, and decadent desserts, all crafted with the finest ingredients.
Whether you crave comfort food or gourmet flavors, we’ve got something special waiting just for you.</p>
      <div className='explore-menu-list'>
        {menu_list.map((item,index)=>{
          return (
            <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
              <img  className={category===item.menu_name?"active":""} src={item.menu_image} alt=""></img>
              <p>{item.menu_name}</p>
            </div>
          )
        })}
      </div>
      <hr></hr>
    </div>
  )
}

export default ExploreMenu
