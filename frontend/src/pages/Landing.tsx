import Beneficios from '../components/landing/Beneficios'
import ComoFunciona from '../components/landing/ComoFunciona'
import Footer from '../components/landing/Footer'
import Hero from '../components/landing/Hero'
import Navbar from '../components/landing/Navbar'
import BackgroundDecor from '../components/landing/BackgroundDecor'

function Landing() {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-bg-900 text-text">
      <BackgroundDecor />
      <Navbar />
      <main
        className="relative z-10 flex-1 pt-[76px] focus-visible:outline-2 focus-visible:outline-accent"
        id="conteudo"
        tabIndex={-1}
      >
        <Hero />
        <ComoFunciona />
        <Beneficios />
      </main>
      <Footer />
    </div>
  )
}

export default Landing
