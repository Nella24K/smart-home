import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { useLanguage } from "@/contexts/LanguageContext"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const { language, setLanguage, t } = useLanguage()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  }

  return (
    <>
      {/* Ligne dorée décorative de séparation - Plus douce */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className="h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        style={{ transformOrigin: "center" }}
      />
      
      <motion.footer
        ref={ref}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
        className="bg-white border-t border-gold/30"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
            {/* Logo et description - Plus spacieux */}
            <motion.div variants={itemVariants} className="col-span-1 md:col-span-2">
              <Link to="/" className="block">
                  <motion.div 
                    className="flex items-center space-x-4 mb-2 group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                  >
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <img
                      src="/images/logo.png"
                      alt="MA MAISON CONNECTEE CI"
                      className="h-12 md:h-16 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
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
                </motion.div>
              </Link>
              <p className="text-gray-700 text-sm font-light leading-relaxed max-w-md">
                {t("footer.description")}
              </p>
            </motion.div>

            {/* Pages principales */}
            <motion.div variants={itemVariants}>
              <h3 className="text-gray-800 text-xs uppercase tracking-[0.15em] mb-2 font-light">
                {t("footer.navigation")}
              </h3>
              <ul className="space-y-2">
                {[
                  { to: "/", labelKey: "nav.home" },
                  { to: "/a-propos", labelKey: "nav.about" },
                  { to: "/securite-avancee", labelKey: "nav.security" },
                  { to: "/confort-plus", labelKey: "nav.comfort" },
                ].map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      delay: 0.25 + index * 0.08,
                      duration: 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94] as const
                    }}
                  >
                    <Link
                      to={link.to}
                      className="text-gray-700 hover:text-gold-700 transition-all duration-300 text-sm font-light relative group block"
                    >
                      <span className="relative z-10">{t(link.labelKey)}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold-700 to-gold/50 transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services et Solutions */}
            <motion.div variants={itemVariants}>
              <h3 className="text-gray-800 text-xs uppercase tracking-[0.15em] mb-2 font-light">
                {t("footer.services")}
              </h3>
              <ul className="space-y-2">
                {[
                  { to: "/cinema-prive", labelKey: "nav.cinema" },
                  { to: "/mur-video", labelKey: "nav.videoWall" },
                  { to: "/systeme-multiroom", labelKey: "nav.multiroom" },
                  { to: "/systemes-solaires", labelKey: "nav.solar" },
                  { to: "/systemes-hotellers", labelKey: "nav.hotel" },
                ].map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      delay: 0.3 + index * 0.08,
                      duration: 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94] as const
                    }}
                  >
                    <Link
                      to={link.to}
                      className="text-gray-700 hover:text-gold-700 transition-all duration-300 text-sm font-light relative group block"
                    >
                      <span className="relative z-10">{t(link.labelKey)}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold-700 to-gold/50 transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Ligne de séparation - Plus douce */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gold/20 pt-3"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-2">
              <motion.p 
                className="text-gray-600 text-xs font-light"
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {t("footer.copyright")}
              </motion.p>
              <div className="flex items-center space-x-8">
                {[t("footer.privacy"), t("footer.terms")].map((link, index) => (
                  <motion.a
                    key={link}
                    href="#"
                    className="text-gray-600 hover:text-gold-700 transition-all duration-300 text-xs font-light relative group"
                    whileHover={{ scale: 1.02, y: -1 }}
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : {}}
                    transition={{ 
                      delay: 0.55 + index * 0.08,
                      duration: 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94] as const
                    }}
                  >
                    <span className="relative z-10">{link}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold-700 to-transparent transition-all duration-500 ease-out group-hover:w-full"></span>
                  </motion.a>
                ))}
                
                {/* Sélecteur de langue FR/EN */}
                <motion.div
                  className="flex items-center space-x-2"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ delay: 0.65, duration: 0.5 }}
                >
                  <span className="text-gray-600 text-xs font-light mr-2">{t("footer.language")}:</span>
                  <div className="flex items-center space-x-1 bg-gray-100 rounded-full p-1">
                    <motion.button
                      onClick={() => setLanguage("fr")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                        language === "fr"
                          ? "bg-gold-700 text-white shadow-md"
                          : "text-gray-600 hover:text-gold-700"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      FR
                    </motion.button>
                    <motion.button
                      onClick={() => setLanguage("en")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                        language === "en"
                          ? "bg-gold-700 text-white shadow-md"
                          : "text-gray-600 hover:text-gold-700"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      EN
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    </>
  )
}
