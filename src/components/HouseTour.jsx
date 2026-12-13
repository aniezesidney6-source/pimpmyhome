import { useEffect, useRef } from 'react'
import mountHouseTour from '../lib/houseTourPlayback'
import './HouseTour.css'

export default function HouseTour() {
  const section = useRef(null)

  useEffect(() => mountHouseTour(section.current), [])

  return (
    <section id="house-tour" className="house-tour" ref={section} aria-labelledby="house-tour-title">
      <div className="house-tour__stage" tabIndex={-1}>
        <img
          className="house-tour__poster"
          src={`${import.meta.env.BASE_URL}house-tour/frames/001.jpg`}
          alt=""
          fetchPriority="high"
        />
        <canvas className="house-tour__canvas" aria-hidden="true" />
        <p className="house-tour__room" hidden />

        <div className="house-tour__intro">
          <div className="house-tour__copy">
            <h1 id="house-tour-title">Interiors composed for light, material and time.</h1>
            <p className="house-tour__description">
              A Lagos interior design studio shaping residential, hospitality and commercial spaces, built to last.
            </p>
            <div className="house-tour__actions">
              <a className="house-tour__cta" href="#selected-work">Explore the house</a>
              <a className="house-tour__skip" href="#selected-work">Skip tour</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
