import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Footer } from "@/components/Footer"
import { SecuriteAvancee } from "@/pages/SecuriteAvancee"
import { ConfortPlus } from "@/pages/ConfortPlus"
import { APropos } from "@/pages/APropos"
import { CinemaPrive } from "@/pages/CinemaPrive"
import { AnimatePresence, motion } from "framer-motion"
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext"
import './App.css'

function HomePage() {
  const { t } = useLanguage()
  return (
    <motion.div 
      className="pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero 1 - Section principale */}
      <Hero
        title={t("home.hero1.title")}
        subtitle=""
        slogan={t("home.hero1.slogan")}
        backgroundImage="/images/hero-1.jpg.jpg"
        className="mb-12"
        showBrandOverlay={true}
      />

      {/* Hero 2 - Section Sécurité */}
      <Hero
        title={t("home.hero2.title")}
        subtitle={t("home.hero2.subtitle")}
        slogan={t("home.hero2.slogan")}
        backgroundImage="/images/hero-2-securite.jpg.jpg"
        discoverButtonLink="/securite-avancee"
        className="my-12"
      />

      {/* Hero 3 - Section Confort Plus */}
      <Hero
        title={t("home.hero3.title")}
        subtitle={t("home.hero3.subtitle")}
        slogan={t("home.hero3.slogan")}
        backgroundImage="/images/hero-3-innovation.jpg.jpg"
        discoverButtonLink="/confort-plus"
        className="mt-12"
      />
    </motion.div>
  )
}

function AppContent() {
  const location = useLocation()
  const isCinemaPage = location.pathname === "/cinema-prive"
  const isAProposPage = location.pathname === "/a-propos"
  
  return (
    <div className="min-h-screen bg-black">
      {/* Ne pas afficher le header principal sur la page Cinéma privé */}
      {!isCinemaPage && <Header />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/securite-avancee" element={<SecuriteAvancee />} />
          <Route path="/confort-plus" element={<ConfortPlus />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/cinema-prive" element={<CinemaPrive />} />
          <Route path="/mur-video" element={<HomePage />} />
          <Route path="/systeme-multiroom" element={<HomePage />} />
          <Route path="/systemes-solaires" element={<HomePage />} />
          <Route path="/systemes-hotellers" element={<HomePage />} />
        </Routes>
      </AnimatePresence>
      {/* Ne pas afficher le footer sur la page Cinéma privé et la page À propos */}
      {!isCinemaPage && !isAProposPage && <Footer />}
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  )
}

export default App
