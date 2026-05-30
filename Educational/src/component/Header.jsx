import React from 'react'
import { FaArrowRight } from "react-icons/fa";

function Header() {
  return (
    <header id ="header">
      <nav class="navbar">
        <a href="#" class="logo">EduBridge</a>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Product</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
        <div className='account'>
            <a href="#">Login</a>
            <a href="#" className='btn-join'> Join US <FaArrowRight /></a>
        </div>
      </nav>
    </header>
  )
}

export default Header
