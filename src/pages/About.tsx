import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import Problem from '../sections/Problem'
import HowItWorks from '../sections/HowItWorks'
import Features from '../sections/Features'
import Cta from '../sections/Cta'

export default function About() {
  return (
    <div className="grain bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
