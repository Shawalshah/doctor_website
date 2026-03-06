import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TeamPage from './pages/TeamPage'
import DiagnosticLabPage from './pages/DiagnosticLabPage'
import HearingTestsPage from './pages/HearingTestsPage'
import OnlineHearingTestPage from './pages/OnlineHearingTestPage'
import BrandsPage from './pages/BrandsPage'
import BrandDetailPage from './pages/BrandDetailPage'
import ComparisonPage from './pages/ComparisonPage'
import PediatricPage from './pages/PediatricPage'
import HomeVisitPage from './pages/HomeVisitPage'
import SuccessStoriesPage from './pages/SuccessStoriesPage'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/diagnostic-lab" element={<DiagnosticLabPage />} />
            <Route path="/hearing-tests" element={<HearingTestsPage />} />
            <Route path="/online-hearing-test" element={<OnlineHearingTestPage />} />
            <Route path="/hearing-aid-brands" element={<BrandsPage />} />
            <Route path="/hearing-aid-brands/:brandSlug" element={<BrandDetailPage />} />
            <Route path="/hearing-aid-comparison" element={<ComparisonPage />} />
            <Route path="/pediatric-hearing-care" element={<PediatricPage />} />
            <Route path="/home-visit-services" element={<HomeVisitPage />} />
            <Route path="/success-stories" element={<SuccessStoriesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:blogSlug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
