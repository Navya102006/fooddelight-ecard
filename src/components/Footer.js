import React from 'react'
import './Footer.css'

export default function Footer()
{
  return(
    <footer className="footer">
      <p>© 2024 FoodDelight. All rights reserved.</p>
      <div className="footer-links">
        <a href="/">Home</a> | <a href="/menu">Menu</a> | <a href="/about">About</a> | <a href="/contact">Contact</a>
      </div>
      <p>📞 +1 (555) 123-4567 | ✉ info@fooddelight.com | 📍 123 Food Street, NY 10001</p>
    </footer>
  )
}
