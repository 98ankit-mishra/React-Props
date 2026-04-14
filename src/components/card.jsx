import React, { useState } from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  const [logoFailed, setLogoFailed] = useState(false)


  return (
    <div className="card">
        <div className="top">
          {logoFailed ? (
            <div className="logo-fallback" aria-label={`${props.company} logo`}>
              {props.company?.charAt(0)?.toUpperCase() || '?'}
            </div>
          ) : (
            <img
              src={props.brandLogo}
              alt={`${props.company} logo`}
              onError={() => setLogoFailed(true)}
              loading="lazy"
            />
          )}
          <button>Save<Bookmark/></button>
        </div>
        <div>
          <div className="center">
          <h3>{props.company} <span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>


        </div>
        </div>
        <div className="bottom">
          
            <div>
              <h3>{props.pay}</h3>
              <p>{props.location}</p>

            </div>
           
            <button>Apply Now</button>

          </div>


    </div>
  )
}

export default Card
