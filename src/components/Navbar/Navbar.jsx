import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search_icon.svg'
import bellicon from '../../assets/bell_icon.svg'
import profileicon from '../../assets/profile_img.png'
import careticon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'

function Navbar() {
  const navref = useRef();

  useEffect(() => {
    window.addEventListener('scroll',()=>{
      console.log(window.scrollY);
      if(window.scrollY >=80){
        navref.current.classList.add('nav-dark');
      }
      else{
        navref.current.classList.remove('nav-dark');

      }
    })
  }, [])
  
  return (
    <div className='navbar' ref={navref}>
      
      <div className="navbar-left">
        <img src={logo} alt="" />

        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>
      <div className="navbar-right">

        <img src={search} alt="" className='icons'/>
        <p>children</p>

        <img src={bellicon} alt="" className='icons'/>
        

        <div className="navbar-profile">
        <img src={profileicon} alt="" className='profile'/>
          <img src={careticon} alt="" />

          <div className="dropdown">
            <p onClick={()=>logout()}>Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
