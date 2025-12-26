import React from 'react'
import './Footer.css'
import yt from '../../assets/youtube_icon.png'
import twitter from '../../assets/twitter_icon.png'
import insta from '../../assets/instagram_icon.png'
import fb from '../../assets/facebook_icon.png'
function Footer() {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={yt} alt="" />
        <img src={twitter} alt="" />
        <img src={insta} alt="" />
        <img src={fb} alt="" />
      </div>

      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact us</li>
      </ul>
      <p className='copyright'>&copy; 2024-2025 Netflix, Inc.</p>
    </div>
  )
}

export default Footer
