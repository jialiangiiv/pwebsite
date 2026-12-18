import React, { useState, useEffect, useRef } from 'react'
import Preloader from './Components/Pre/Pre'
import Footer from './Components/Footer/Footer'
import NavBar from './Components/Nav/Nav'

import About from './Pages/About/About'
import Publications from './Pages/Publications/Publications'

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [load, upadateLoad] = useState(true)

  const aboutRef = useRef()
  const publicationsRef = useRef()

  const scrollComponent = (elem) => {
    elem.current.scrollIntoView({ behavior: 'smooth' })
  }

  // Hide the preloader once fonts and page assets are ready (3s safety cap)
  useEffect(() => {
    const done = () => upadateLoad(false)
    const loaded = new Promise((r) =>
      document.readyState === 'complete'
        ? r()
        : window.addEventListener('load', r, { once: true }),
    )
    Promise.all([document.fonts.ready, loaded]).then(done)
    const cap = setTimeout(done, 3000)
    return () => clearTimeout(cap)
  }, [])

  return (
    <div>
      <Preloader load={load} />
      <div className="App" id={load ? 'no-scroll' : 'scroll'}>
        <NavBar
          aboutRef={aboutRef}
          publicationsRef={publicationsRef}
          scrollComponent={scrollComponent}
        />
        <div ref={aboutRef}>
          <About />
        </div>
        <div ref={publicationsRef}>
          <Publications />
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default App
