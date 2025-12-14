import { motion } from 'framer-motion'
import { Play, Music, ChevronDown, Disc, Star, Sparkles } from 'lucide-react'

const Hero = () => {
  const handleScroll = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-500 via-dark-400 to-dark-500" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              rotate: { duration: 50, repeat: Infinity, ease: "linear" },
              scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute -top-1/2 -right-1/2 w-full h-full"
          >
            <div className="w-full h-full bg-gradient-radial from-primary-500/10 via-transparent to-transparent" />
          </motion.div>
          
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1, 1.3, 1],
            }}
            transition={{ 
              rotate: { duration: 60, repeat: Infinity, ease: "linear" },
              scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full"
          >
            <div className="w-full h-full bg-gradient-radial from-accent-500/10 via-transparent to-transparent" />
          </motion.div>
        </div>

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Floating stars */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              opacity: [0.2, 0.6, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            <Star 
              size={15 + i * 5} 
              className="text-accent-500/40" 
              fill="currentColor"
            />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center min-h-screen py-20 sm:py-24">
          
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/20 border border-primary-500/30 rounded-full mb-6"
            >
              <Sparkles size={16} className="text-primary-500" />
              <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">
                La Nueva Estrella del Rap
              </span>
            </motion.div>

            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none mb-4"
            >
              <span className="text-white">SAIDE</span>
              <br />
              <span className="text-gradient">MARIAHN</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-base md:text-lg uppercase tracking-[0.15em] text-gray-400 mb-6"
            >
              Artista Urbana • Rapera • B.C.S. México
            </motion.p>

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-gray-300 font-light italic mb-8 max-w-xl mx-auto lg:mx-0"
            >
              "La música es mi voz, el rap es mi arma, 
              y cada verso cuenta mi verdad"
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => handleScroll('#musica')}
                className="btn-primary flex items-center justify-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Music size={20} className="group-hover:animate-pulse" />
                Escuchar Música
              </motion.button>
              
              <motion.button
                onClick={() => handleScroll('#videos')}
                className="btn-outline flex items-center justify-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={20} className="group-hover:animate-pulse" />
                Ver Videos
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-8 mt-10 pt-8 border-t border-white/10"
            >
              {[
                { value: '500K+', label: 'Reproducciones' },
                { value: '50+', label: 'Canciones' },
                { value: '100+', label: 'Shows' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-2xl md:text-3xl text-gradient mb-1">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative order-1 lg:order-2 flex justify-center"
          >
            {/* Glow effect behind image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-72 h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] bg-gradient-to-br from-primary-500/30 via-accent-500/20 to-primary-500/30 rounded-full blur-3xl"
              />
            </div>

            {/* Main image container */}
            <motion.div
              className="relative z-10"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Decorative ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 md:-inset-4 border-2 border-dashed border-primary-500/30 rounded-2xl"
              />
              
              {/* Second decorative ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 md:-inset-8 border border-accent-500/20 rounded-2xl"
              />

              {/* Image frame */}
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] lg:w-[340px] lg:h-[450px] rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl shadow-primary-500/20">
                <img
                  src="/images/saide-hero.jpg"
                  alt="Saide Mariahn - Artista Rapera"
                  className="w-full h-full object-cover object-top"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-500/90 via-dark-500/20 to-transparent" />
                
                {/* Name badge on image */}
                <div className="absolute bottom-3 left-3 right-3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="glass rounded-xl p-3 text-center"
                  >
                    <p className="font-display text-xl md:text-2xl text-white">SAIDE MARIAHN</p>
                    <p className="text-primary-400 text-xs uppercase tracking-widest">RAP B.C.S.</p>
                  </motion.div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 md:top-2 md:-right-6 glass rounded-xl px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <Star className="text-accent-500" size={16} fill="currentColor" />
                  <span className="text-white text-sm font-bold">Rising Star</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-2 -left-2 md:bottom-12 md:-left-6 glass rounded-xl px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <Disc className="text-primary-500 animate-spin" style={{ animationDuration: '3s' }} size={16} />
                  <span className="text-white text-sm font-bold">Now Playing</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:block"
      >
        <motion.button
          onClick={() => handleScroll('#historia')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-gray-400 active:text-primary-500 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
        >
          <ChevronDown size={28} />
        </motion.button>
      </motion.div>
    </section>
  )
}

export default Hero
