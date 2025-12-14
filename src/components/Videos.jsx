import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Play, X, ExternalLink, Calendar, Eye } from 'lucide-react'

const videos = [
  {
    id: 1,
    title: 'Mi Verdad (Official Video)',
    videoId: 'dQw4w9WgXcQ', // Placeholder YouTube ID
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=640&h=360&fit=crop',
    views: '250K',
    date: '2023',
    description: 'Video oficial del sencillo más exitoso.',
  },
  {
    id: 2,
    title: 'Calles de Fuego',
    videoId: 'dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=640&h=360&fit=crop',
    views: '180K',
    date: '2023',
    description: 'Un viaje visual por las calles que me vieron crecer.',
  },
  {
    id: 3,
    title: 'Reina del Asfalto (Live Session)',
    videoId: 'dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=640&h=360&fit=crop',
    views: '120K',
    date: '2022',
    description: 'Sesión en vivo grabada en el estudio.',
  },
  {
    id: 4,
    title: 'Guerrera ft. MC Soul',
    videoId: 'dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=640&h=360&fit=crop',
    views: '95K',
    date: '2022',
    description: 'Colaboración épica con MC Soul.',
  },
  {
    id: 5,
    title: 'Sin Cadenas (Acoustic)',
    videoId: 'dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=640&h=360&fit=crop',
    views: '75K',
    date: '2021',
    description: 'Versión acústica íntima.',
  },
  {
    id: 6,
    title: 'Detrás de Cámaras - Gira 2023',
    videoId: 'dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=640&h=360&fit=crop',
    views: '50K',
    date: '2023',
    description: 'Un vistazo exclusivo al backstage de la gira.',
  },
]

const Videos = () => {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const [selectedVideo, setSelectedVideo] = useState(null)

  return (
    <section id="videos" ref={ref} className="py-16 sm:py-20 md:py-24 lg:py-32 bg-dark-400 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary-500/5 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="section-subtitle mb-4">Contenido Audiovisual</p>
          <h2 className="section-title">
            Mis <span className="text-gradient">Videos</span>
          </h2>
        </motion.div>

        {/* Featured video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div 
            onClick={() => setSelectedVideo(videos[0])}
            className="relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden cursor-pointer group"
          >
            <img
              src={videos[0].thumbnail}
              alt={videos[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Play button */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary-500/90 flex items-center justify-center group-hover:bg-primary-500 transition-colors glow-primary">
                <Play size={36} className="text-white ml-2" />
              </div>
            </motion.div>

            {/* Info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs uppercase tracking-wider rounded-full mb-3">
                Destacado
              </span>
              <h3 className="font-heading text-2xl md:text-3xl text-white mb-2">
                {videos[0].title}
              </h3>
              <div className="flex items-center gap-4 text-gray-300 text-sm">
                <span className="flex items-center gap-1">
                  <Eye size={16} />
                  {videos[0].views} vistas
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {videos[0].date}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {videos.slice(1).map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => setSelectedVideo(video)}
              className="glass rounded-xl overflow-hidden cursor-pointer card-hover group"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="w-14 h-14 rounded-full bg-primary-500 flex items-center justify-center"
                  >
                    <Play size={24} className="text-white ml-1" />
                  </motion.div>
                </div>
                
                {/* Duration badge */}
                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                  3:45
                </span>
              </div>

              {/* Info */}
              <div className="p-4">
                <h4 className="font-heading text-lg text-white mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
                  {video.title}
                </h4>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-gray-500 text-sm">
                  <span className="flex items-center gap-1">
                    <Eye size={14} />
                    {video.views}
                  </span>
                  <span>{video.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* YouTube channel link */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-heading uppercase tracking-wider rounded-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={20} />
            Ver más en YouTube
            <ExternalLink size={16} />
          </motion.a>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 p-2 text-white hover:text-primary-500 transition-colors z-10"
              >
                <X size={32} />
              </button>

              {/* Video embed */}
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Videos
