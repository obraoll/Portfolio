'use client'

import { motion } from 'framer-motion'
import { Download, ExternalLink } from 'lucide-react'

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">À propos</h2>
          <p className="text-xl text-gray-600">
            Étudiant passionné par le développement et l'innovation.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Étudiant en BTS SIO option SLAM à l'INSTA, je me spécialise dans le développement web moderne, 
              la data science et le design UX/UI. J'aime créer des projets qui allient rigueur technique et 
              esthétique moderne.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Curieux, méthodique et créatif, je progresse constamment par la pratique et la collaboration 
              sur des projets innovants utilisant les dernières technologies comme React, TypeScript, Next.js 
              et Three.js.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <motion.a
                href="#"
                className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5 mr-2" />
                Télécharger mon CV
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center px-6 py-3 border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                En savoir plus
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
