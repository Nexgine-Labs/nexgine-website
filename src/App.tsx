import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Expertise from './sections/Expertise'
import Projects from './sections/Projects'
import Innovation from './sections/Innovation'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <Navbar />

      <main className="bg-[#08090D]">
        <Hero />
        <About />
        <Expertise/>
        <Projects/>
        <Innovation/>
        <Contact/>
        <Footer/>
      </main>
    </>
  )
}

export default App