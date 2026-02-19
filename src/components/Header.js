import React from 'react'
import logo from '../assets/logo.png'
import './Header.css'
import Navbar from './Navbar'


const Header = () => {
  return (
    <header className='header'>
      <div className='header-container'>
        <a href='/' className='branding'>
          <img src={logo} alt='Logo-klubu' className='logo' />
          <h2>BK Spartak Medzev</h2>
        </a>
        <Navbar/>
      </div>

      

    </header>
  )
}

export default Header
