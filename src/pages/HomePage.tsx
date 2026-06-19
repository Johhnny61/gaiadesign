import { useEffect } from 'react'
import { ActiveSectionProvider } from '../context/ActiveSectionContext'
import { SmoothScroll } from '../components/SmoothScroll'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Catalog } from '../components/Catalog'
import { OrderForm } from '../components/OrderForm'
import { Process } from '../components/Process'
import { Footer } from '../components/Footer'
import { scrollToSection } from '../utils/scroll'

export function HomePage() {
  useEffect(() => {
    if (window.location.hash === '#order') {
      window.setTimeout(() => scrollToSection('order'), 800)
    }
  }, [])

  return (
    <SmoothScroll>
      <ActiveSectionProvider>
        <Header />
        <main id="main-content" aria-label="Основной контент">
          <Hero />
          <About />
          <Catalog />
          <OrderForm />
          <Process />
          <Footer />
        </main>
      </ActiveSectionProvider>
    </SmoothScroll>
  )
}
