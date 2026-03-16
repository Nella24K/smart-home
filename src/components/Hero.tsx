import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

interface HeroProps {
  title: string
  subtitle?: string
  slogan: string
  backgroundImage?: string
  className?: string
  linkTo?: string
  titleLinkTo?: string
  showBrandOverlay?: boolean
  discoverButtonLink?: string
}

export function Hero({ title, subtitle, slogan, backgroundImage, className = "", linkTo, titleLinkTo, showBrandOverlay = false, discoverButtonLink }: HeroProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: true })
  
  const titleElement = (
    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold mb-8 tracking-tight leading-tight">
      {titleLinkTo ? (
        <Link 
          to={titleLinkTo} 
          className="bg-gradient-to-r from-white via-white to-gold/80 bg-clip-text text-transparent hover:to-gold transition-all duration-300 cursor-pointer inline-block drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          {title}
        </Link>
      ) : (
        <span className="bg-gradient-to-r from-white via-white to-gold/80 bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
          {title}
        </span>
      )}
    </h1>
  )

  // Animations variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
  }

  const content = (
    <>
      {/* Overlay pour garder le texte lisible sur l'image - Plus léger pour Hero 1 */}
      {backgroundImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 ${showBrandOverlay ? 'bg-gradient-to-b from-black/50 via-black/40 to-black/50' : 'bg-black/60'}`}
        >
          {showBrandOverlay && (
            <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10"></div>
          )}
        </motion.div>
      )}

      {/* Contenu */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-6 ${showBrandOverlay ? 'max-w-5xl mx-auto' : 'max-w-5xl mx-auto'}`}
      >
        {showBrandOverlay ? (
          <div className="text-center w-full">
            {/* Style spécial pour Hero 1 avec overlay de marque - Centré */}
            <motion.h1
              variants={titleVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 tracking-tight leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,1)]"
            >
              {title}
            </motion.h1>
            <motion.h2
              variants={titleVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-10 tracking-tight leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,1)]"
            >
              {slogan}
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <p className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide">
                <span className="text-white drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">MA</span>{" "}
                <span className="text-white drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">MAISON CONNECTÉE</span>{" "}
                <span className="text-white drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">X</span>{" "}
                <Link
                  to="/a-propos"
                  className="text-gold-600 drop-shadow-[0_4px_16px_rgba(0,0,0,1)] hover:text-gold-700 transition-all duration-300 relative group inline-block"
                >
                  <span className="relative">
                    JOSUÉ KOBENAN
                    <motion.span
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </span>
                </Link>
              </p>
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-white font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-[0_4px_16px_rgba(0,0,0,1)]"
            >
              Prenez le contrôle de votre maison, à votre façon. Alimenté par{" "}
              <span className="text-white font-semibold">la technologie intelligente de Ma Maison Connectée.</span>
            </motion.p>
          </div>
        ) : (
          <>
            {subtitle && (
              <motion.p
                variants={itemVariants}
                className="text-gold-600 text-xs md:text-sm uppercase tracking-[0.4em] mb-6 font-semibold drop-shadow-[0_4px_16px_rgba(0,0,0,1)]"
              >
                {subtitle}
              </motion.p>
            )}
            <motion.div variants={itemVariants}>
              {titleElement}
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-white font-semibold leading-relaxed max-w-3xl mx-auto drop-shadow-[0_4px_16px_rgba(0,0,0,1)] mb-8"
            >
              {slogan}
            </motion.p>
            {discoverButtonLink && (
              <motion.div
                variants={itemVariants}
                className="flex justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative"
                >
                  <Link
                    to={discoverButtonLink}
                    className="group relative inline-flex items-center justify-center px-10 py-5 overflow-hidden font-light text-sm uppercase tracking-[0.2em] text-black bg-gradient-to-r from-gold via-gold/95 to-gold border-2 border-gold rounded-lg transition-all duration-500 shadow-lg shadow-gold/30"
                  >
                    {/* Effet de brillance animé */}
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                        ease: "easeInOut",
                      }}
                    />
                    
                    {/* Overlay au hover */}
                    <span className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                    
                    {/* Effet de glow au hover */}
                    <span className="absolute inset-0 rounded-lg bg-gold/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></span>
                    
                    <span className="relative flex items-center space-x-3 z-10">
                      <motion.span
                        animate={{
                          letterSpacing: ["0.2em", "0.3em", "0.2em"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        Découvrir
                      </motion.span>
                      <motion.svg 
                        className="w-5 h-5" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </motion.svg>
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </>
        )}
      </motion.div>

      {/* Ligne décorative dorée en bas - plus visible avec animation */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/80 to-transparent shadow-lg shadow-gold/20"
        style={{ transformOrigin: "center" }}
      ></motion.div>
      
      {/* Lignes décoratives latérales - plus visibles avec animation */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-32 bg-gradient-to-b from-transparent via-gold/60 to-transparent"
        style={{ transformOrigin: "center" }}
      ></motion.div>
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[2px] h-32 bg-gradient-to-b from-transparent via-gold/60 to-transparent"
        style={{ transformOrigin: "center" }}
      ></motion.div>
    </>
  )

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] as const }}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${linkTo ? 'cursor-pointer group transition-all duration-300 hover:scale-[1.01]' : ''} ${className}`}
    >
      {/* Image de fond avec flou pour Hero 2 et 3 + Parallaxe */}
      {backgroundImage && (
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ 
            scale: !showBrandOverlay ? 1.1 : 1, 
            opacity: 1,
            y: !showBrandOverlay ? [0, -20, 0] : 0,
          }}
          transition={{ 
            duration: 1.2, 
            ease: "easeOut",
            y: !showBrandOverlay ? {
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            } : undefined,
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: !showBrandOverlay ? 'blur(3px)' : undefined,
          }}
        />
      )}
      
      {/* Effet de brillance dorée subtil */}
      {showBrandOverlay && (
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(212,175,55,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(212,175,55,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(212,175,55,0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 pointer-events-none"
        />
      )}
      {linkTo ? (
        <Link to={linkTo} className="absolute inset-0 z-20">
          {content}
          {/* Indicateur visuel au hover */}
          <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Link>
      ) : (
        content
      )}
    </motion.section>
  )
}
