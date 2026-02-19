import React from 'react'
import './Navbar.css'

const NavBar = () => {
  return (
    <nav className='main-nav'>
        <ul>
            <li><a href='/'>Domov</a></li>
            <li><a href='/'>Hámornicky polmaratón</a></li>
            <li><a href='/'>Členovia klubu</a></li>
            <li><a href='/'>Kontakt</a></li>
        </ul>
    </nav>
  )
}

export default NavBar