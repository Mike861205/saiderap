import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { X, ZoomIn, ChevronLeft, ChevronRight, Grid3X3, LayoutGrid } from 'lucide-react'

const images = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1000&fit=crop',
    alt: 'En el estudio',
    category: 'Estudio',
    aspectRatio: 'portrait',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&h=800&fit=crop',
    alt: 'Concierto en vivo',
    category: 'Shows',
    aspectRatio: 'landscape',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=800&fit=crop',
    alt: 'Sesión fotográfica',
    category: 'Promocional',
    aspectRatio: 'square',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&h=800&fit=crop',
    alt: 'Festival de música',
    category: 'Shows',
    aspectRatio: 'landscape',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=1000&fit=crop',
    alt: 'Backstage',
    category: 'Backstage',
    aspectRatio: 'portrait',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&h=800&fit=crop',
    alt: 'Grabando nuevo álbum',
    category: 'Estudio',
    aspectRatio: 'square',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=800&fit=crop',
    alt: 'Tour 2023',
    category: 'Shows',
    aspectRatio: 'landscape',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=800&h=1000&fit=crop',
    alt: 'Meet & Greet',
    category: 'Fans',
    aspectRatio: 'portrait',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&h=800&fit=crop',
    alt: 'Ensayando',
    category: 'Backstage',
    aspectRatio: 'square',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=1200&h=800&fit=crop',
    alt: 'Video shoot',
    category: 'Promocional',
    aspectRatio: 'landscape',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&h=1000&fit=crop',
    alt: 'En concierto',
    category: 'Shows',
    aspectRatio: 'portrait',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=800&fit=crop',
    alt: 'Street session',
    category: 'Promocional',
    aspectRatio: 'square',
  },
]

const categories = ['Todos', 'Shows', 'Estudio', 'Promocional', 'Backstage', 'Fans']

const Galeria = () => {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [layout, setLayout] = useState('masonry')

  const filteredImages = activeCategory === 'Todos' 
    ? images 
    : images.filter(img => img.category === activeCategory)

  const currentIndex = selectedImage 
    ? filteredImages.findIndex(img => img.id === selectedImage.id)
    : -1

  const goToNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1])
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1])
    }
  }

  return (
    <section id="galeria" ref={ref} className="py-16 sm:py-20 md:py-24 lg:py-32 bg-dark-500 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <p className="section-subtitle mb-4">Momentos Capturados</p>
          <h2 className="section-title">
            Mi <span className="text-gradient">Galería</span>
          </h2>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8"
        >
          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Layout toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setLayout('masonry')}
              className={`p-2 rounded-lg transition-all ${
                layout === 'masonry' ? 'bg-primary-500 text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setLayout('grid')}
              className={`p-2 rounded-lg transition-all ${
                layout === 'grid' ? 'bg-primary-500 text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              <Grid3X3 size={20} />
            </button>
          </div>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          layout
          className={`${
            layout === 'masonry' 
              ? 'columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-2 sm:gap-3 md:gap-4 space-y-2 sm:space-y-3 md:space-y-4'
              : 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                className={`${layout === 'masonry' ? 'break-inside-avoid' : ''} group cursor-pointer`}
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative overflow-hidden rounded-lg sm:rounded-xl glass">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      layout === 'grid' ? 'aspect-square' : ''
                    }`}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="p-4 bg-white/20 backdrop-blur-sm rounded-full"
                      >
                        <ZoomIn size={24} className="text-white" />
                      </motion.div>
                    </div>
                    
                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4">
                      <p className="text-white font-medium text-xs sm:text-base">{image.alt}</p>
                      <p className="text-gray-300 text-xs sm:text-sm hidden sm:block">{image.category}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load more button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 sm:mt-10 md:mt-12 text-center"
        >
          <motion.button
            className="btn-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver más fotos
          </motion.button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            onClick={() => setSelectedImage(null)}
          >
            {/* Navigation buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goToPrev()
              }}
              disabled={currentIndex === 0}
              className="absolute left-2 sm:left-4 md:left-8 p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20"
            >
              <ChevronLeft size={24} className="sm:w-7 sm:h-7" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              disabled={currentIndex === filteredImages.length - 1}
              className="absolute right-2 sm:right-4 md:right-8 p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20"
            >
              <ChevronRight size={24} className="sm:w-7 sm:h-7" />
            </button>

            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-20"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl max-h-[80vh] sm:max-h-[85vh] mx-2 sm:mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[80vh] sm:max-h-[85vh] object-contain rounded-lg"
              />
              
              {/* Image info */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <p className="text-white font-heading text-base sm:text-xl">{selectedImage.alt}</p>
                <p className="text-gray-400 text-sm">{selectedImage.category}</p>
              </div>
            </motion.div>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-sm">
              {currentIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Galeria
