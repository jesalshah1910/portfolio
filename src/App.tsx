import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { Footer, Nav, ScrollManager, ScrollProgress } from './components/ui'
import {
  About,
  AISection,
  Contact,
  Hero,
  Journey,
  Process,
  Skills,
  Testimonials,
  Work,
} from './components/sections'
import CaseStudyPage from './pages/CaseStudyPage'

function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Process />
      <AISection />
      <Skills />
      <Journey />
      <Testimonials />
      <Contact />
    </>
  )
}

// The standalone single-file build is opened via file://, where history routing
// can't work — fall back to hash routing there.
const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <ScrollProgress />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          {/* Under file:// hash routing, section anchors like #work become paths — render Home and let ScrollManager scroll. */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}
