import React from 'react'
import './About.css'
import aboutImg from '../assets/about.jpg'
import eventImg from '../assets/eventImg.jpg'

const About = () => {
  return (
    <section className='about-section'>
        <div className='about-container'>
            <div className='about-item about-item-left'>
                <h2 className='about-item-heading'>O nás</h2>
                <p>
                    Bežecký klub Spartak Medzev pôsobí od roku 2010 a združuje priaznivcov vytrvalostného behu a aktívneho životného štýlu. 
                </p>

                <p>    
                    Jeho cieľom je systematicky rozvíjať vytrvalostné športy,
                    podporovať športovanie všetkých vekových kategórií a dôstojne reprezentovať mesto Medzev na regionálnej aj celoslovenskej úrovni.
                </p>
            </div> 

            <div className='about-item about-item-right'>
                <h2 className='about-item-heading'>Hámornícky polmaratón</h2>
                <p>
                    Hámornícky polmaratón je tradičné športové podujatie organizované klubom v rámci osláv mesta Medzev.
                </p>
                <p>
                    Súčasťou podujatia sú aj sprievodné behy vrátane Hámorníckej desiatky a detských kategórií, čím vytvára priestor pre športové zapojenie širokej verejnosti. 
                </p>

            
            </div> 


    


            

        
        </div>
    
    </section>
  )
}

export default About