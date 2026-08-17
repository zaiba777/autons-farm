import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import './App.css'

function App() {
  return (
    <div className="site-shell">
      <Header />
      <main><Home /></main>
      <Footer />
    </div>
  )
}

export default App
