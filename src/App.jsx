import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Strip } from './components/Strip'
import { Deliverables } from './components/Deliverables'
import { Process } from './components/Process'
import { Gallery } from './components/Gallery'
import { CustomFrames } from './components/CustomFrames'
import { Pricing } from './components/Pricing'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Deliverables />
        <Process />
        <Gallery />
        <CustomFrames />
        <Pricing />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}
