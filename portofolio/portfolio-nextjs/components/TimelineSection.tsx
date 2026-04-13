'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Calendar } from 'lucide-react'

const TimelineSection = () => {
  const timelineData = [
    {
      type: 'education',
      title: 'BTS SIO (SLAM)',
      organization: 'INSTA, Paris',
      period: '2024 – en cours',
      description: 'Spécialisation en développement d\'applications et solutions logicielles.',
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      type: 'education',
      title: 'Licence 2 Data Science',
      organization: 'ECES',
      period: '2022 – 2024',
      description: 'Formation en science des données, analyse statistique et machine learning.',
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      type: 'work',
      title: 'Développeur Web',
      organization: 'Association UGOP',
      period: 'Avril – Juin 2025',
      description: 'Développement et maintenance du site web associatif avec ReadyMag.',
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      type: 'work',
      title: 'Chargé de Communication',
      organization: 'Group SLANDAV',
      period: '2022 – 2024',
      description: 'Gestion de la communication digitale et création de contenu visuel.',
      icon: <Briefcase className="w-6 h-6" />
    }
  ]

  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Parcours</h2>
          <p className="text-xl text-gray-600">
            Formation et expériences professionnelles.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                className="group relative bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
                  item.type === 'education' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-green-100 text-green-600'
                }`}>
                  {item.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-primary-600 font-medium mb-1">
                  {item.organization}
                </p>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-1" />
                  {item.period}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelineSection
