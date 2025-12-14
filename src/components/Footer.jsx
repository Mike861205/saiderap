import { motion } from 'framer-motion'
import { 
  Instagram, 
  Twitter, 
  Youtube, 
  Music, 
  Mail, 
  MapPin,
  Heart,
  ExternalLink
} from 'lucide-react'

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-500' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com', color: 'hover:text-blue-400' },
  { name: 'YouTube', icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-500' },
  { name: 'TikTok', icon: Music, href: 'https://tiktok.com', color: 'hover:text-white' },
]

const streamingLinks = [
  { name: 'Spotify', href: '#' },
  { name: 'Apple Music', href: '#' },
  { name: 'YouTube Music', href: '#' },
  { name: 'SoundCloud', href: '#' },
  { name: 'Deezer', href: '#' },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const handleNavClick = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-dark-600 border-t border-white/5">
      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <motion.a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#inicio')
              }}
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <span className="font-display text-xl text-white">SM</span>
              </div>
              <span className="font-display text-xl text-white tracking-wider">
                SAIDE<span className="text-primary-500">MARIAHN</span>
              </span>
            </motion.a>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Saide Mariahn - Joven promesa del rap mexicano, originaria de Baja California Sur. 
              Creando música auténtica que inspira a una nueva generación.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-white/5 rounded-lg text-gray-400 transition-all ${social.color} hover:bg-white/10`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading text-white uppercase tracking-wider mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', href: '#inicio' },
                { name: 'Historia', href: '#historia' },
                { name: 'Música', href: '#musica' },
                { name: 'Videos', href: '#videos' },
                { name: 'Galería', href: '#galeria' },
                { name: 'Recorrido', href: '#recorrido' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Streaming */}
          <div>
            <h4 className="font-heading text-white uppercase tracking-wider mb-6">
              Escúchame en
            </h4>
            <ul className="space-y-3">
              {streamingLinks.map((platform) => (
                <li key={platform.name}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-primary-500 transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    {platform.name}
                    <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-white uppercase tracking-wider mb-6">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:booking@saiderap.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary-500 transition-colors text-sm group"
                >
                  <Mail size={18} className="text-primary-500" />
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5">Booking & Prensa</p>
                    <p className="group-hover:text-primary-500">booking@saiderap.com</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:management@saiderap.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary-500 transition-colors text-sm group"
                >
                  <Mail size={18} className="text-primary-500" />
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5">Management</p>
                    <p className="group-hover:text-primary-500">management@saiderap.com</p>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-primary-500" />
                <div>
                  <p className="text-gray-500 text-xs mb-0.5">Basada en</p>
                  <p>Baja California Sur, MX</p>
                </div>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-gray-500 text-sm mb-3">Suscríbete al newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-400 transition-colors"
                >
                  OK
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} SAIDE MARIAHN. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Términos de Uso
              </a>
            </div>

            <p className="text-gray-600 text-sm flex items-center gap-1">
              Hecho con <Heart size={14} className="text-primary-500" /> en México
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
