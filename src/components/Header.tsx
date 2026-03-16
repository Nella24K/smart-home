import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1])
  const headerShadow = useTransform(scrollY, [0, 100], [0.05, 0.15])
  const { t } = useLanguage()
  const location = useLocation()
  const isAProposPage = location.pathname === "/a-propos"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const logoVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  }

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        opacity: headerOpacity,
        boxShadow: `0 10px 30px -10px rgba(0, 0, 0, ${headerShadow})`
      }}
      className={`fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-lg border-b transition-all duration-300 ${
        scrolled ? 'border-gold/50 shadow-xl' : 'border-gold/30 shadow-lg'
      }`}
    >
      {/* Ligne dorée animée en haut */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        style={{ transformOrigin: "left" }}
      />
      
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo avec animations simples */}
          <Link to="/" className="flex items-center group">
            <motion.div
              variants={logoVariants}
              initial="initial"
              animate="animate"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              {/* Logo image */}
              <img
                src="/images/logo.png"
                alt="MA MAISON CONNECTEE CI"
                className="h-20 md:h-24 w-auto object-contain relative z-10 transition-opacity duration-300 group-hover:opacity-90"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  const currentSrc = target.src
                  
                  // Essaie d'autres formats si logo.png n'existe pas
                  if (currentSrc.includes('logo.png')) {
                    target.src = '/images/logo.jpg'
                  } else if (currentSrc.includes('logo.jpg')) {
                    target.src = '/images/logo-mmc.png'
                  } else if (currentSrc.includes('logo-mmc.png')) {
                    target.src = '/images/logo-mmc.jpg'
                  } else {
                    // Si aucune image n'existe, cache l'image
                    target.style.display = 'none'
                  }
                }}
              />
            </motion.div>
          </Link>

          {/* Navigation Desktop avec animations simples et élégantes - Masquée sur la page À propos */}
          {!isAProposPage && (
            <motion.div 
              className="hidden lg:flex items-center space-x-6 xl:space-x-8"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.3,
                  },
                },
              }}
            >
              {[
                { to: "/cinema-prive", labelKey: "nav.cinema", isSpecial: true },
                { to: "/mur-video", labelKey: "nav.videoWall" },
                { to: "/systeme-multiroom", labelKey: "nav.multiroom" },
                { to: "/systemes-solaires", labelKey: "nav.solar" },
                { to: "/systemes-hotellers", labelKey: "nav.hotel" },
              ].map((link) => (
                <motion.div
                  key={link.to}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    to={link.to}
                    className={`transition-colors duration-300 font-light tracking-wide text-xs xl:text-sm uppercase relative group py-2 ${
                      link.isSpecial 
                        ? "text-gold-700 hover:text-gold-800 font-medium" 
                        : "text-gold-700 hover:text-gold-600"
                    }`}
                  >
                    <span className="relative inline-block">
                      {t(link.labelKey)}
                      
                      {/* Ligne de soulignement simple et élégante */}
                      <motion.span 
                        className={`absolute bottom-0 left-0 h-[1px] ${
                          link.isSpecial ? "bg-gold-800" : "bg-gold-700"
                        }`}
                        initial={{ width: link.isSpecial ? "100%" : 0 }}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Menu Mobile Button avec animation simple - Masqué sur la page À propos */}
          {!isAProposPage && (
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gold-700 hover:text-gold-600 transition-colors p-2"
              aria-label="Menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <motion.svg
                className="w-6 h-6 text-gold-700"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={isMenuOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </motion.svg>
            </motion.button>
          )}
        </nav>

        {/* Menu Mobile avec animations simples - Masqué sur la page À propos */}
        {!isAProposPage && (
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="lg:hidden mt-4 pb-4 border-t border-gold/30 pt-4 overflow-hidden"
              >
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08,
                        delayChildren: 0.1,
                      },
                    },
                  }}
                  className="flex flex-col space-y-3"
                >
                  {[
                    { to: "/cinema-prive", labelKey: "nav.cinema", isSpecial: true },
                    { to: "/mur-video", labelKey: "nav.videoWall" },
                    { to: "/systeme-multiroom", labelKey: "nav.multiroom" },
                    { to: "/systemes-solaires", labelKey: "nav.solar" },
                    { to: "/systemes-hotellers", labelKey: "nav.hotel" },
                  ].map((link) => (
                    <motion.div
                      key={link.to}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { 
                          opacity: 1, 
                          x: 0,
                          transition: {
                            duration: 0.3,
                            ease: "easeOut"
                          }
                        }
                      }}
                    >
                      <Link
                        to={link.to}
                        onClick={() => setIsMenuOpen(false)}
                        className={`transition-colors duration-300 font-light tracking-wide text-sm uppercase py-2 relative block ${
                          link.isSpecial 
                            ? "text-gold-700 hover:text-gold-800 font-medium" 
                            : "text-gold-700 hover:text-gold-600"
                        }`}
                      >
                        {t(link.labelKey)}
                        <motion.span 
                          className={`absolute bottom-0 left-0 h-[1px] ${
                            link.isSpecial ? "bg-gold-800" : "bg-gold-700"
                          }`}
                          initial={{ width: link.isSpecial ? "100%" : 0 }}
                          whileHover={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.header>
  )
}
