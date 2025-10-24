import {Hero, About, Services, Gallery, Footer, Contact, AnimatedBg, Navbar} from './assets/index.js'

export default function App() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <AnimatedBg />
      </div>
      <Navbar/>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
