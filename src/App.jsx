import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import HeroComponent from './components/HeroComponent'
import Projects from './components/Projects'
import Overview from './components/Overview'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <HeroComponent />
      <Projects />
      <Overview />
      <ContactUs />
      <Footer />
    </>
  )
}

export default App
