import React from 'react'
import './Pages.css'

export default function About()
{
  return(
    <div className="page">
      <h2>About FoodDelight</h2>
      <p>Bringing delicious, quality food to your table since 2020</p>
      
      <h3>Our Story</h3>
      <p>FoodDelight was born from a simple passion: creating exceptional food experiences for everyone. What started as a small family kitchen has grown into a beloved restaurant serving thousands of happy customers.</p>

      <h3>Our Values</h3>
      <div className="features">
        <div><h4>❤️ Quality First</h4><p>We use only the finest ingredients.</p></div>
        <div><h4>🤝 Community Focused</h4><p>Supporting local farmers & suppliers.</p></div>
        <div><h4>🏆 Excellence</h4><p>Committed to delivering great taste & service.</p></div>
      </div>

      <h3>Meet Our Team</h3>
      <p>Our chefs and staff work together to bring the best dining experience possible. Each member is dedicated to excellence and passionate about food.</p>
    </div>
  )
}
