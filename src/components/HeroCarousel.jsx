import { useEffect, useState } from 'react'

const slides = ['/images/hero-farm-1.png', '/images/hero-farm-2.png']

function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => setCurrent((slide) => (slide + 1) % slides.length), 7000)
    return () => window.clearInterval(timer)
  }, [paused])

  const move = (direction) => setCurrent((slide) => (slide + direction + slides.length) % slides.length)

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="hero__slides" aria-hidden="true">
        {slides.map((src, index) => <div className={`hero__slide${index === current ? ' is-current' : ''}`} key={src}><img src={src} alt="" onError={(event) => { event.currentTarget.hidden = true }} /></div>)}
      </div>
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="eyebrow eyebrow--light">Tasmania, Australia</p>
        <h1 id="hero-heading">Free-Roam Beef Cattle &amp; Sustainable Farming in Tasmania</h1>
        <p>Building a modern farming operation focused on livestock management, pasture development, and long-term agricultural growth.</p>
        <a className="button button--primary" href="#introduction">Explore Our Farm</a>
      </div>
      <div className="hero__controls container">
        <div className="hero__arrows"><button type="button" onClick={() => move(-1)} aria-label="Previous slide">←</button><button type="button" onClick={() => move(1)} aria-label="Next slide">→</button></div>
        <div className="hero__indicators" aria-label="Choose carousel slide">
          {slides.map((src, index) => <button className={index === current ? 'is-current' : ''} type="button" aria-label={`Show slide ${index + 1}`} aria-current={index === current ? 'true' : undefined} onClick={() => setCurrent(index)} key={src} />)}
        </div>
      </div>
    </section>
  )
}

export default HeroCarousel
