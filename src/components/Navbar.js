import React from 'react'
import {Link} from 'react-router-dom'
import './Navbar.css'

export default function Navbar()
{
  return(
    <nav className="navbar">
      <div className="logo">🍴 FoodDelight</div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
