import './App.css'
import { Header } from './header/Header'
import { ServicesSection } from './sections/about-me/Services'
import { Footer } from './sections/footer/Footer'
import { PrimaryCta } from './sections/primary-cta/PrimatyCta'
import { Questions } from './sections/questions/Questions'
import { WhyMe } from './sections/why-me/WhyMe'

function App() {

  return (
    <>
    <Header/>
      <PrimaryCta/>
      <ServicesSection/>
      <WhyMe/>
      <Questions/>
      <Footer/>
    </>
  )
}

export default App
