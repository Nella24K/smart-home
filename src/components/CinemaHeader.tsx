import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"

export function CinemaHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1])
  const headerShadow = useTransform(scrollY, [0, 100], [0.05, 0.15])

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
        ease: "easeOut"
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
        ease: "easeOut"
      }
    }
  }

  // 4 éléments de navigation pour le cinéma privé (incluant le retour au site principal)
  const navItems = [
    { to: "/", label: "Maison Connectée", isMainSite: true },
    { to: "/cinema-prive", label: "Accueil" },
    { to: "/cinema-prive#equipements", label: "Équipements" },
    { to: "/cinema-prive#realisations", label: "Réalisations" },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        opacity: headerOpacity,
        boxShadow: `0 10px 30px -10px rgba(0, 0, 0, ${headerShadow})`
      }}
      className={`fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b transition-all duration-300 ${
        scrolled ? 'border-gold/60 shadow-xl' : 'border-gold/50 shadow-lg'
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
          {/* Navigation Desktop - 4 éléments en haut à gauche */}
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
            {navItems.map((link) => (
              <motion.div
                key={link.to}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  to={link.to}
                  className={`transition-colors duration-300 font-light tracking-wide text-xs xl:text-sm uppercase relative group py-2 ${
                    link.isMainSite 
                      ? "text-gold-500 hover:text-gold-400 font-medium" 
                      : "text-white hover:text-gold-500"
                  }`}
                >
                  <span className="relative inline-block">
                    {link.label}
                    
                    {/* Ligne de soulignement simple et élégante */}
                    <motion.span 
                      className={`absolute bottom-0 left-0 h-[1px] ${
                        link.isMainSite ? "bg-gold-800" : "bg-gold-700"
                      }`}
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Logo en haut à droite avec effet de glow */}
          <Link to="/" className="flex items-center group ml-auto">
            <motion.div
              variants={logoVariants}
              initial="initial"
              animate="animate"
              whileHover={{ scale: 1.08, rotate: [0, -2, 2, -2, 0] }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* Effet de glow doré au hover */}
              <motion.div
                className="absolute inset-0 bg-gold/30 rounded-full blur-xl opacity-0 group-hover:opacity-100"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <img
                src="/images/ciné.png"
                alt="Cinéma Privé"
                className="h-16 md:h-20 w-auto object-contain relative z-10 transition-all duration-300 group-hover:opacity-90 group-hover:brightness-110"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  const currentSrc = target.src
                  
                  // Essaie d'autres formats si ciné.png n'existe pas
                  if (currentSrc.includes('ciné.png')) {
                    target.src = '/images/cine.png'
                  } else if (currentSrc.includes('cine.png')) {
                    target.src = '/images/cinema.png'
                  } else {
                    target.style.display = 'none'
                  }
                }}
              />
            </motion.div>
          </Link>

          {/* Menu Mobile Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white hover:text-gold-500 transition-colors p-2 ml-4"
            aria-label="Menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              className="w-6 h-6"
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
        </nav>

        {/* Menu Mobile avec animations simples */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden mt-4 pb-4 border-t border-gold/50 pt-4 overflow-hidden"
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
                {navItems.map((link) => (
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
                        link.isMainSite 
                          ? "text-gold-500 hover:text-gold-400 font-medium" 
                          : "text-white hover:text-gold-500"
                      }`}
                    >
                      {link.label}
                      <motion.span 
                        className={`absolute bottom-0 left-0 h-[1px] ${
                          link.isMainSite ? "bg-gold-800" : "bg-gold-700"
                        }`}
                        initial={{ width: 0 }}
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
      </div>
    </motion.header>
  )
}
