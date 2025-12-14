import { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Historia from './components/Historia'
import Musica from './components/Musica'
import Videos from './components/Videos'
import Galeria from './components/Galeria'
import Recorrido from './components/Recorrido'
import Footer from './components/Footer'
import Loader from './components/Loader'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <Router>
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <Historia />
          <Musica />
          <Videos />
          <Galeria />
          <Recorrido />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  )
}

export default App
