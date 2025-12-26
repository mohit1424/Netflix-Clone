import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import herobanner from '../../assets/hero_banner.jpg'
import herotitle from '../../assets/hero_title.png'
import play from '../../assets/play_icon.png'
import info from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'
function Home() {
  return (
    <div className='home'>
      <Navbar/>

      <div className="hero">
        <img src={herobanner} alt="" className='banner-img' />

        <div className="hero-caption">
          <img src={herotitle} alt="" className='caption-img'/>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis libero odit, nulla, velit incidunt error enim ratione quam eos quaerat inventore dicta? Earum assumenda ducimus, molestiae repudiandae repellendus totam atque.</p>

          <div className="hero-btn">
          <button className='btn'><img src={play} alt="" />Play</button>
          <button className='btn dark-btn'><img src={info} alt="" />More Info</button>
        </div>
        <TitleCards/>

        </div>

      
      </div>
      <div className="more-cards">
        <TitleCards title="Now Playing"  category="now_playing" />
        <TitleCards title="Popular" category="popular"/>
        <TitleCards title="Top Rated" category="top_rated"/>
        <TitleCards title="Upcoming" category="upcoming"/>
       </div>

       <Footer/>
    </div>
  )
}

export default Home
