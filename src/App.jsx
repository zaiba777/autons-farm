import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Gallery from './pages/Gallery.jsx'
import Operations from './pages/Operations.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Contact from './pages/Contact.jsx'
import './App.css'

const pages = { Home, About, Gallery, Operations, Opportunities, Contact }

function App() {
  const pagePath = window.location.pathname.replace(/\/$/, '')
  const currentPage = pagePath === '/about'
    ? 'About'
    : pagePath === '/gallery'
      ? 'Gallery'
      : pagePath === '/operations'
        ? 'Operations'
        : pagePath === '/opportunities'
          ? 'Opportunities'
          : pagePath === '/contact'
            ? 'Contact'
            : 'Home'
  const CurrentPage = pages[currentPage]

  return (
    <div className="site-shell">
      <Header currentPage={currentPage} />
      <main><CurrentPage /></main>
      <Footer />
    </div>
  )
}

export default App
