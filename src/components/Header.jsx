import { useState } from 'react'

const navItems = ['Home', 'About', 'Gallery', 'Operations', 'Opportunities']

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="Auton's Free-Roam Farm home">
          <span className="brand__name">Auton&apos;s</span>
          <span className="brand__descriptor">Free-Roam Farm · Tasmania</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="primary-navigation" onClick={() => setIsOpen((open) => !open)}>
          <span className="sr-only">Toggle navigation</span><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
        <nav className={`site-nav${isOpen ? ' site-nav--open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a className={item === 'Home' ? 'is-active' : ''} href={item === 'Home' ? '#top' : `#${item.toLowerCase()}`} key={item} onClick={() => setIsOpen(false)}>{item}</a>
          ))}
          <a className="button button--nav" href="#contact" onClick={() => setIsOpen(false)}>Contact Us</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
