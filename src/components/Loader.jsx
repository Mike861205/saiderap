import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-500">
      <div className="text-center">
        {/* Logo animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.div
            animate={{ 
              rotate: 360,
              boxShadow: [
                '0 0 20px rgba(230, 62, 109, 0.3)',
                '0 0 40px rgba(230, 62, 109, 0.6)',
                '0 0 20px rgba(230, 62, 109, 0.3)',
              ]
            }}
            transition={{ 
              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              boxShadow: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto"
          >
            <span className="font-display text-3xl sm:text-4xl text-white">SM</span>
          </motion.div>
        </motion.div>

        {/* Text animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-display text-2xl md:text-3xl text-white mb-2">
            SAIDE<span className="text-primary-500">MARIAHN</span>
          </h2>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-gray-500 text-sm uppercase tracking-widest"
          >
            Cargando...
          </motion.div>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="mt-8 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 max-w-xs mx-auto rounded-full"
        />
      </div>
    </div>
  )
}

export default Loader
