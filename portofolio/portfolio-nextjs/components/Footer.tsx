'use client'

import { Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Obraoll</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Portfolio de Dawn-Smith Obraoll, développeur web passionné par les technologies modernes 
              comme React, TypeScript, Next.js et Three.js.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/obraoll"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">À propos</a></li>
              <li><a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projets</a></li>
              <li><a href="#skills" className="text-gray-300 hover:text-white transition-colors">Compétences</a></li>
              <li><a href="#timeline" className="text-gray-300 hover:text-white transition-colors">Parcours</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">📍 Saint-Cyr-l'École, Île-de-France</li>
              <li><a href="mailto:contact@example.com" className="text-gray-300 hover:text-white transition-colors">📧 contact@example.com</a></li>
              <li><a href="https://github.com/obraoll" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">🔗 GitHub</a></li>
            </ul>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Dawn-Smith Obraoll. Tous droits réservés.
          </p>
          <p className="text-gray-400 text-sm mt-2 sm:mt-0">
            Développé avec React, TypeScript, Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
