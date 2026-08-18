import { useEffect, useState } from 'react'

const navItems = [
  ['Home', '/'],
  ['About', '/about'],
  ['Gallery', '/gallery'],
  ['Operations', '/operations'],
  ['Opportunities', '/opportunities'],
]

function Header({ currentPage }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen)

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="/" aria-label="Auton's Free-Roam Farm home">
          <img src="/images/afrf-logo-1.png" alt="Auton's Free-Roam Farm" />
        </a>
        <button className={`menu-toggle${isOpen ? ' is-open' : ''}`} type="button" aria-expanded={isOpen} aria-controls="primary-navigation" onClick={() => setIsOpen((open) => !open)}>
          <span className="sr-only">Toggle navigation</span><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
        <nav className={`site-nav${isOpen ? ' site-nav--open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
          {navItems.map(([item, href]) => (
            <a className={item === currentPage ? 'is-active' : ''} href={href} key={item} onClick={() => setIsOpen(false)}>{item}</a>
          ))}
          <a className="button button--nav" href="/contact" aria-current={currentPage === 'Contact' ? 'page' : undefined} onClick={() => setIsOpen(false)}>Contact Us</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
