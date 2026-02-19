import React from 'react'
import './Hero.css'
import Herocard from './Herocard'
import Heroimg from '../assets/heroimg.png'

const Hero = () => {
  return (
  <section className="hero">
    <div className="container">
      <h1 className='hero-heading'>BEŽECKÝ KLUB <span className='highlight'>SPARTAK MEDZEV</span></h1>
      <h2 className='hero-subheading'>Spájame vášeň pre vytrvalostný beh <br></br><span className='highlight'>od roku 2010.</span> </h2>
      <img src={Heroimg} alt='runner' className='hero-img' />

      <div className='hero-stats'>
        <Herocard />
      </div>

    </div>

    <div className="wave">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
         fill="#ffffff"
          d="M0,128L60,160C120,192,240,256,360,266.7C480,277,600,235,720,202.7C840,171,960,149,1080,160C1200,171,1320,213,1380,234.7L1440,256L1440,320L0,320Z"
           ></path>
      </svg>
    </div>
  </section>

  )
}

export default Hero