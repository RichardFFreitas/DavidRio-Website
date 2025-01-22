import Header from './components/Header'
import { LanguageProvider } from './context/LanguageContext'
import AboutMe from './components/About'
import CityTourCarousel from './components/CityTour'
import Hero from './components/Hero'
import TransferCarousel from './components/Transfer'
import OrcamentoForm from './components/Orçamento'
import WhatsappButton from './components/WhatsappButton'

function App() {

  return (
    <LanguageProvider >
    <Header />
    <WhatsappButton/>
    <Hero />
    <CityTourCarousel/>
    <TransferCarousel/>
    <OrcamentoForm/>
    <AboutMe />
    </LanguageProvider >
  )
}

export default App
