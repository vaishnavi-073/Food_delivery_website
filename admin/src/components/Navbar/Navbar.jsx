import React from 'react'
import './Navbar.css'
import { assets } from './../../assets/assets';

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="navbar-brand">
            <span className="brand-name">FoodieHub Admin</span>
        </div>
        <img src={assets.profile_image} alt="Profile" className="profile" />
    </div>
  )
}

export default Navbar