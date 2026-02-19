import React from 'react'
import './Herocard.css'
import data from '../components/data'

const Herocard = () => {
  return (
    <div className='hero-card'>
      {data.map((oneCard) => {
        const { id, icon: Icon, title, subtitle } = oneCard

        return (
          <div key={id} className='one-card'>
            <div>
              <Icon className='savage-icon'/>
            </div>
            <h3>{title}</h3>
            <h4>{subtitle}</h4>
          </div>
        )
      })}
    </div>
  )
}

export default Herocard
