import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Calendar, MapPin, Users, Mic, Award, Star, Disc, Music } from 'lucide-react'

const timelineData = [
  {
    year: '2024',
    events: [
      {
        type: 'show',
        title: 'Festival Urbano Internacional',
        location: 'Ciudad de México',
        date: 'Diciembre 2024',
        description: 'Headliner del festival más grande de música urbana.',
        icon: Mic,
        color: 'primary',
      },
      {
        type: 'collab',
        title: 'Colaboración con MC Internacional',
        location: 'Miami, USA',
        date: 'Noviembre 2024',
        description: 'Single con artista de fama mundial.',
        icon: Users,
        color: 'accent',
      },
    ],
  },
  {
    year: '2023',
    events: [
      {
        type: 'tour',
        title: 'Gira Nacional "Voces"',
        location: '15 ciudades',
        date: 'Marzo - Agosto 2023',
        description: 'Tour por las principales ciudades del país.',
        icon: MapPin,
        color: 'primary',
      },
      {
        type: 'album',
        title: 'Lanzamiento "Nuevo Capítulo"',
        location: 'Todas las plataformas',
        date: 'Junio 2023',
        description: 'Tercer álbum de estudio con 14 tracks.',
        icon: Disc,
        color: 'accent',
      },
      {
        type: 'award',
        title: 'Premio Mejor Artista Urbana',
        location: 'Premios de la Música',
        date: 'Octubre 2023',
        description: 'Reconocimiento a la trayectoria artística.',
        icon: Award,
        color: 'primary',
      },
    ],
  },
  {
    year: '2022',
    events: [
      {
        type: 'album',
        title: 'Álbum "Libertad"',
        location: 'Streaming worldwide',
        date: 'Abril 2022',
        description: 'Segundo álbum alcanzando 100K reproducciones.',
        icon: Music,
        color: 'accent',
      },
      {
        type: 'show',
        title: 'Festival Hip Hop Nation',
        location: 'Buenos Aires, Argentina',
        date: 'Julio 2022',
        description: 'Primera presentación internacional.',
        icon: Star,
        color: 'primary',
      },
    ],
  },
  {
    year: '2021',
    events: [
      {
        type: 'single',
        title: 'Sencillo "Reina del Asfalto"',
        location: 'Digital release',
        date: 'Marzo 2021',
        description: 'Sencillo viral con más de 200K reproducciones.',
        icon: Disc,
        color: 'primary',
      },
      {
        type: 'collab',
        title: 'Colaboración "Unidas"',
        location: 'Proyecto colectivo',
        date: 'Agosto 2021',
        description: 'Colaboración con 5 artistas femeninas.',
        icon: Users,
        color: 'accent',
      },
    ],
  },
  {
    year: '2020',
    events: [
      {
        type: 'album',
        title: 'Primer Álbum "Voces del Barrio"',
        location: 'Lanzamiento mundial',
        date: 'Febrero 2020',
        description: '12 tracks que marcarían el inicio de una carrera.',
        icon: Music,
        color: 'accent',
      },
    ],
  },
]

const upcomingEvents = [
  {
    date: '28 DIC 2024',
    title: 'Concierto de Año Nuevo',
    location: 'Arena Central',
    city: 'Ciudad de México',
    soldOut: false,
  },
  {
    date: '15 ENE 2025',
    title: 'Festival Urbano',
    location: 'Estadio Nacional',
    city: 'Bogotá, Colombia',
    soldOut: true,
  },
  {
    date: '22 FEB 2025',
    title: 'Tour Latinoamérica',
    location: 'Teatro Metropolitan',
    city: 'Buenos Aires',
    soldOut: false,
  },
]

const Recorrido = () => {
  const [ref, inView] = useInView({ threshold: 0.05 })

  return (
    <section id="recorrido" ref={ref} className="py-16 sm:py-20 md:py-24 lg:py-32 bg-dark-400 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-primary-500/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-accent-500/5 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="section-subtitle mb-4">Mi Trayectoria</p>
          <h2 className="section-title">
            Recorrido <span className="text-gradient">Artístico</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500" />

              {timelineData.map((yearData, yearIndex) => (
                <motion.div
                  key={yearData.year}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: yearIndex * 0.2 }}
                  className="mb-12 last:mb-0"
                >
                  {/* Year badge */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-8 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center relative z-10">
                      <span className="font-display text-sm md:text-xl text-white">{yearData.year}</span>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                  </div>

                  {/* Events */}
                  <div className="pl-10 sm:pl-12 md:pl-20 lg:pl-24 space-y-3 sm:space-y-4">
                    {yearData.events.map((event, eventIndex) => (
                      <motion.div
                        key={event.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: yearIndex * 0.2 + eventIndex * 0.1 }}
                        className="glass rounded-xl p-5 hover:bg-white/10 transition-all duration-300 card-hover group"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-lg ${
                            event.color === 'primary' 
                              ? 'bg-primary-500/20 text-primary-500' 
                              : 'bg-accent-500/20 text-accent-500'
                          }`}>
                            <event.icon size={20} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                event.color === 'primary'
                                  ? 'bg-primary-500/20 text-primary-400'
                                  : 'bg-accent-500/20 text-accent-400'
                              }`}>
                                {event.type.toUpperCase()}
                              </span>
                              <span className="text-gray-500 text-sm">{event.date}</span>
                            </div>
                            
                            <h4 className="font-heading text-lg text-white mb-1 group-hover:text-primary-500 transition-colors">
                              {event.title}
                            </h4>
                            
                            <p className="text-gray-400 text-sm mb-2">{event.description}</p>
                            
                            <div className="flex items-center gap-1 text-gray-500 text-sm">
                              <MapPin size={14} />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming events sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="lg:sticky lg:top-32 h-fit"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="font-heading text-xl text-white mb-6 flex items-center gap-2">
                <Calendar className="text-primary-500" size={24} />
                Próximos Shows
              </h3>

              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="relative overflow-hidden rounded-xl bg-white/5 p-4 hover:bg-white/10 transition-all group"
                  >
                    {event.soldOut && (
                      <div className="absolute top-2 right-2">
                        <span className="px-2 py-1 bg-red-500 text-white text-xs uppercase rounded-full">
                          Sold Out
                        </span>
                      </div>
                    )}
                    
                    <div className="flex gap-4">
                      <div className="text-center flex-shrink-0">
                        <div className="w-14 h-14 rounded-lg bg-primary-500/20 flex flex-col items-center justify-center">
                          <span className="text-primary-500 font-display text-lg leading-none">
                            {event.date.split(' ')[0]}
                          </span>
                          <span className="text-primary-500 text-xs">
                            {event.date.split(' ')[1]}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading text-white group-hover:text-primary-500 transition-colors truncate">
                          {event.title}
                        </h4>
                        <p className="text-gray-500 text-sm truncate">{event.location}</p>
                        <p className="text-gray-600 text-sm flex items-center gap-1 mt-1">
                          <MapPin size={12} />
                          {event.city}
                        </p>
                      </div>
                    </div>

                    {!event.soldOut && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-4 py-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-heading uppercase rounded-lg hover:from-primary-500 hover:to-primary-400 transition-all"
                      >
                        Comprar Boletos
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="#"
                className="block text-center mt-6 text-primary-500 hover:text-primary-400 text-sm font-medium transition-colors"
                whileHover={{ x: 5 }}
              >
                Ver todos los eventos →
              </motion.a>
            </div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass rounded-2xl p-6 mt-6"
            >
              <h3 className="font-heading text-lg text-white mb-4">Estadísticas 2024</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Shows', value: '45+' },
                  { label: 'Ciudades', value: '20' },
                  { label: 'Países', value: '5' },
                  { label: 'Fans', value: '100K+' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="font-display text-2xl text-gradient">{stat.value}</p>
                    <p className="text-gray-500 text-xs uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Recorrido
