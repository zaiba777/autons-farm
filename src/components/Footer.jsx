const footerLinks = ['Home', 'About', 'Gallery', 'Operations', 'Opportunities', 'Contact Us']

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="site-footer__top">
          <div><p className="site-footer__brand">Auton&apos;s Free-Roam Farm</p><p className="site-footer__location">Tasmania, Australia</p></div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map((item) => <a href={item === 'Home' ? '#top' : `#${item.toLowerCase().replace(' ', '-')}`} key={item}>{item}</a>)}
          </nav>
        </div>
        <div className="site-footer__bottom"><p>© {new Date().getFullYear()} Auton&apos;s Free-Roam Farm. All rights reserved.</p></div>
      </div>
    </footer>
  )
}

export default Footer
