import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Clock, Music2, Disc3 } from 'lucide-react'

const songs = [
  {
    id: 1,
    title: 'Mi Verdad',
    album: 'Voces del Barrio',
    year: 2020,
    duration: '3:45',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audio: null, // Placeholder for actual audio
  },
  {
    id: 2,
    title: 'Calles de Fuego',
    album: 'Voces del Barrio',
    year: 2020,
    duration: '4:12',
    cover: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
    audio: null,
  },
  {
    id: 3,
    title: 'Reina del Asfalto',
    album: 'Singles',
    year: 2021,
    duration: '3:58',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop',
    audio: null,
  },
  {
    id: 4,
    title: 'Sin Cadenas',
    album: 'Libertad',
    year: 2022,
    duration: '4:30',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop',
    audio: null,
  },
  {
    id: 5,
    title: 'Guerrera',
    album: 'Libertad',
    year: 2022,
    duration: '3:22',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    audio: null,
  },
  {
    id: 6,
    title: 'Amanecer Urbano',
    album: 'Nuevo Capítulo',
    year: 2023,
    duration: '4:05',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    audio: null,
  },
]

const Musica = () => {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef(null)

  const playSong = (song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentSong(song)
      setIsPlaying(true)
      setProgress(0)
    }
  }

  const nextSong = () => {
    if (!currentSong) return
    const currentIndex = songs.findIndex(s => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % songs.length
    setCurrentSong(songs[nextIndex])
    setProgress(0)
  }

  const prevSong = () => {
    if (!currentSong) return
    const currentIndex = songs.findIndex(s => s.id === currentSong.id)
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1
    setCurrentSong(songs[prevIndex])
    setProgress(0)
  }

  // Simulate progress for demo
  useEffect(() => {
    let interval
    if (isPlaying && currentSong) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            nextSong()
            return 0
          }
          return prev + 0.5
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentSong])

  return (
    <section id="musica" ref={ref} className="py-16 sm:py-20 md:py-24 lg:py-32 bg-dark-500 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -right-40 top-20 w-80 h-80 opacity-5"
        >
          <Disc3 className="w-full h-full text-primary-500" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -left-40 bottom-20 w-96 h-96 opacity-5"
        >
          <Disc3 className="w-full h-full text-accent-500" />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="section-subtitle mb-4">Escucha Mis Tracks</p>
          <h2 className="section-title">
            Mi <span className="text-gradient">Música</span>
          </h2>
        </motion.div>

        {/* Main player */}
        {currentSong && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-8">
                {/* Album cover */}
                <motion.div
                  animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 3, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                  className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 flex-shrink-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full blur-xl opacity-30" />
                  <img
                    src={currentSong.cover}
                    alt={currentSong.title}
                    className="relative w-full h-full object-cover rounded-full border-4 border-white/10"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-dark-500 rounded-full border-2 border-white/20" />
                  </div>
                </motion.div>

                {/* Song info and controls */}
                <div className="flex-1 text-center md:text-left w-full">
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-white mb-1">
                    {currentSong.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {currentSong.album} • {currentSong.year}
                  </p>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>{Math.floor(progress * 0.04)}:{String(Math.floor((progress * 2.4) % 60)).padStart(2, '0')}</span>
                      <span>{currentSong.duration}</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <button
                      onClick={prevSong}
                      className="p-3 text-gray-400 hover:text-white transition-colors"
                    >
                      <SkipBack size={24} />
                    </button>
                    
                    <motion.button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full text-white hover:shadow-lg hover:shadow-primary-500/30 transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
                    </motion.button>
                    
                    <button
                      onClick={nextSong}
                      className="p-3 text-gray-400 hover:text-white transition-colors"
                    >
                      <SkipForward size={24} />
                    </button>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-3 text-gray-400 hover:text-white transition-colors ml-4"
                    >
                      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Songs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {songs.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1 }}
              onClick={() => playSong(song)}
              className={`glass rounded-lg sm:rounded-xl p-3 sm:p-4 cursor-pointer card-hover group ${
                currentSong?.id === song.id ? 'ring-2 ring-primary-500 glow-primary' : ''
              }`}
            >
              <div className="flex items-center gap-3 sm:gap-4">
                {/* Cover */}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    {currentSong?.id === song.id && isPlaying ? (
                      <Pause size={24} className="text-white" />
                    ) : (
                      <Play size={24} className="text-white" />
                    )}
                  </div>
                  {currentSong?.id === song.id && isPlaying && (
                    <motion.div
                      className="absolute inset-0 border-2 border-primary-500 rounded-lg"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading text-base sm:text-lg text-white truncate group-hover:text-primary-500 transition-colors">
                    {song.title}
                  </h4>
                  <p className="text-gray-500 text-sm truncate">{song.album}</p>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Clock size={14} />
                  <span>{song.duration}</span>
                </div>
              </div>

              {/* Year badge */}
              <div className="mt-3 flex justify-between items-center">
                <span className="text-xs text-gray-600">{song.year}</span>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-primary-500 rounded-full"
                      animate={currentSong?.id === song.id && isPlaying ? {
                        height: [4, 16, 8, 12, 4],
                      } : { height: 4 }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Streaming platforms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 sm:mt-12 md:mt-16 text-center"
        >
          <p className="text-gray-500 mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">También disponible en</p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6">
            {['Spotify', 'Apple Music', 'YouTube Music', 'SoundCloud', 'Deezer'].map((platform) => (
              <motion.a
                key={platform}
                href="#"
                className="px-4 py-2 sm:px-6 sm:py-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all text-xs sm:text-sm font-medium"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {platform}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Musica
