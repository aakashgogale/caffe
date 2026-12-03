import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Favorites from './components/Favorites'
import MenuSection from './components/MenuSection'
import Story from './components/Story'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Visit from './components/Visit'
import Reserve from './components/Reserve'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Favorites />
        <MenuSection />
        <Story />
        <Gallery />
        <Testimonials />
        <Visit />
        <Reserve />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  )
}
