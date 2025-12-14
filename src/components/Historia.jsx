import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Mic2, Award, Heart, Star, Quote } from 'lucide-react'

const Historia = () => {
  const [ref, inView] = useInView({ threshold: 0.1 })

  const timeline = [
    {
      year: '2014',
      title: 'El Comienzo',
      description: 'Primeras rimas en las calles de la ciudad. Descubriendo mi pasión por el hip-hop y la cultura urbana.',
      icon: Mic2,
    },
    {
      year: '2016',
      title: 'Primer Single',
      description: 'Lanzamiento del primer sencillo "Mi Verdad". El inicio de una carrera que cambiaría todo.',
      icon: Star,
    },
    {
      year: '2018',
      title: 'Reconocimiento',
      description: 'Nominación a Mejor Artista Nueva en los premios urbanos. La escena comenzó a prestar atención.',
      icon: Award,
    },
    {
      year: '2020',
      title: 'Primer Álbum',
      description: 'Lanzamiento de "Voces del Barrio", mi primer álbum de estudio con 12 tracks originales.',
      icon: Heart,
    },
    {
      year: '2023',
      title: 'Consolidación',
      description: 'Gira nacional, colaboraciones internacionales y más de medio millón de reproducciones.',
      icon: Award,
    },
  ]

  const inspirations = [
    { name: 'Lauryn Hill', role: 'Ícono del Hip-Hop' },
    { name: 'Calle 13', role: 'Rap Latino' },
    { name: 'Rebeca Lane', role: 'Rap Feminista' },
    { name: 'Ana Tijoux', role: 'Rap Chileno' },
  ]

  return (
    <section id="historia" ref={ref} className="py-16 sm:py-20 md:py-24 lg:py-32 bg-dark-400 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-500 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16 lg:mb-24"
        >
          <p className="section-subtitle mb-4">Mi Trayectoria</p>
          <h2 className="section-title">
            Mi <span className="text-gradient">Historia</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
          {/* Biography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                <Quote className="text-primary-500 flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10" />
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl text-white mb-1 sm:mb-2">¿Quién es SAIDE MARIAHN?</h3>
                  <p className="text-gray-400 text-sm sm:text-base">La voz de una generación</p>
                </div>
              </div>
              
              <div className="space-y-3 sm:space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base">
                <p>
                  Saide Mariahn es una joven promesa del rap mexicano, originaria de Baja California Sur. 
                  Desde muy temprana edad demostró una pasión innata por la música urbana, 
                  encontrando en el hip-hop una forma de expresar sus ideas y emociones.
                </p>
                <p>
                  Su estilo único fusiona letras auténticas con flows frescos, representando 
                  a una nueva generación de artistas que están redefiniendo la escena del rap 
                  en México. Con talento natural y determinación, Saide Mariahn está 
                  conquistando los escenarios.
                </p>
                <p>
                  Hoy, esta joven estrella continúa trabajando en su música, inspirando a otros 
                  jóvenes a seguir sus sueños y demostrando que el talento no tiene edad.
                </p>
              </div>

              {/* Inspirations */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="font-heading text-lg text-white mb-4 uppercase tracking-wider">
                  Mis Inspiraciones
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {inspirations.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="bg-white/5 rounded-lg p-3 text-center hover:bg-white/10 transition-colors"
                    >
                      <p className="text-white font-medium text-sm">{item.name}</p>
                      <p className="text-gray-500 text-xs">{item.role}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.15 }}
                  className="relative pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-0 w-8 h-8 rounded-full bg-dark-300 border-2 border-primary-500 flex items-center justify-center">
                    <item.icon size={14} className="text-primary-500" />
                  </div>

                  {/* Content card */}
                  <div className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300 card-hover">
                    <span className="inline-block px-3 py-1 bg-primary-500/20 text-primary-500 text-sm font-heading rounded-full mb-3">
                      {item.year}
                    </span>
                    <h4 className="font-heading text-xl text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Award, label: 'Premios', value: '5' },
            { icon: Mic2, label: 'Colaboraciones', value: '30+' },
            { icon: Star, label: 'Festivales', value: '20+' },
            { icon: Heart, label: 'Fans Activos', value: '50K+' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1 + index * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:glow-primary transition-all duration-300"
            >
              <item.icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
              <p className="font-display text-3xl text-white mb-1">{item.value}</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Historia
