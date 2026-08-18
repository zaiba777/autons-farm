const footerLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Gallery', '/gallery'],
  ['Operations', '/operations'],
  ['Opportunities', '/opportunities'],
  ['Contact Us', '/contact'],
]

const searchRoutes = [
  { terms: ['home'], path: '/' },
  { terms: ['about', 'farm', 'mission', 'vision', 'values'], path: '/about' },
  { terms: ['gallery', 'photos', 'images'], path: '/gallery' },
  { terms: ['operations', 'cattle', 'livestock', 'pasture', 'infrastructure'], path: '/operations' },
  { terms: ['opportunities', 'jobs', 'work', 'careers', 'partnership'], path: '/opportunities' },
  { terms: ['contact', 'phone', 'email', 'location'], path: '/contact' },
]

function Footer() {
  const handleSearch = (event) => {
    event.preventDefault()
    const input = event.currentTarget.elements.search
    const query = input.value.trim().toLowerCase()
    const match = searchRoutes.find(({ terms }) => terms.some((term) => query.includes(term)))

    if (match) {
      window.location.href = match.path
      return
    }

    input.setCustomValidity('Try Home, About, Gallery, Operations, Opportunities, or Contact.')
    input.reportValidity()
  }

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="site-footer__main">
          <a className="footer-brand" href="/" aria-label="Auton's Free-Roam Farm home">
            <img src="/images/afrf-logo-1.png" alt="Auton's Free-Roam Farm" />
          </a>

          <address className="footer-contact">
            <p className="footer-heading">Contact</p>
            <a href="tel:+61476054954">0476 054 954</a>
            <a href="mailto:joseph.auton91@gmail.com">joseph.auton91@gmail.com</a>
            <span>56 Camden Road, Tayene Tas 7259</span>
            <a className="footer-social" href="https://www.facebook.com/share/1BhMHH5AeM/?mibextid=wwXIfr" target="_blank" rel="noreferrer">
              Facebook <span aria-hidden="true">↗</span>
            </a>
          </address>

          <div className="footer-search">
            <p className="footer-heading">Search the Site</p>
            <form role="search" onSubmit={handleSearch}>
              <label className="sr-only" htmlFor="footer-search">Search the site</label>
              <input id="footer-search" name="search" type="search" placeholder="What are you looking for?" list="site-pages" required onInput={(event) => event.currentTarget.setCustomValidity('')} />
              <datalist id="site-pages">
                {footerLinks.map(([name]) => <option value={name} key={name} />)}
              </datalist>
              <button type="submit" aria-label="Submit search">→</button>
            </form>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(([item, href]) => <a href={href} key={item}>{item}</a>)}
        </nav>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Auton&apos;s Free-Roam Farm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
