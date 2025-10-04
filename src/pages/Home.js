import React from 'react'
import {Link} from 'react-router-dom'
import './Pages.css'

export default function Home()
{
  return(
    <div className="page">
      <section className="features">
        <div><h3>🥗 Fresh Ingredients</h3><p>Quality food made with the freshest ingredients</p></div>
        <div><h3>⚡ Fast Delivery</h3><p>Hot food delivered to your door in minutes</p></div>
        <div><h3>⭐ Top Rated</h3><p>Loved by thousands of happy customers</p></div>
      </section>

      <h2 className="section-title">Featured Dishes</h2>
      <div className="grid">
        <div className="card"><img src="https://i.imgur.com/eTmWoAN.png" alt="pizza"/><h3>Margherita Pizza</h3><p>$12.99</p></div>
        <div className="card"><img src="https://i.imgur.com/QqVHdRu.png" alt="burger"/><h3>Classic Burger</h3><p>$10.99</p></div>
        <div className="card"><img src="https://i.imgur.com/o8cd4WY.png" alt="spaghetti"/><h3>Spaghetti Carbonara</h3><p>$13.49</p></div>
      </div>
      <div className="center"><Link to="/menu" className="btn">See Full Menu</Link></div>
    </div>
  )
}
