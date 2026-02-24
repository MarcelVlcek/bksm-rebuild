import React from 'react'
import './Support.css'

const Support = () => {
  return (
    <div className='support'>
        <div className='support-wrapper'>
            <h2 className='support-heading'>
                Bežíme ďalej aj vďaka vám
            </h2>

            <p className='support-text'>
                Darujte nám 2 % z vašich daní.
            </p>

            <p className='support-text'>    
                Ďakujeme, že ste súčasťou našej cesty.
            </p>
            <a href='/tlacivo-2percenta.pdf' download className='download-btn'>
                Tlačivo 2 %
            </a>

        </div>
    </div>
  )
}

export default Support