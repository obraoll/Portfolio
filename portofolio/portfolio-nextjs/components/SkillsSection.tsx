'use client'

import { motion } from 'framer-motion'
import { Code2, Smartphone, Cloud, Brain, Palette, Server } from 'lucide-react'

const SkillsSection = () => {
  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Frontend Moderne',
      description: 'React, Vue.js, TypeScript, Next.js, Tailwind CSS',
      technologies: ['React', 'Vue.js', 'TypeScript', 'Next.js', 'Tailwind'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: 'Backend & API',
      description: 'Node.js, Python, FastAPI, GraphQL, MongoDB',
      technologies: ['Node.js', 'Python', 'FastAPI', 'GraphQL', 'MongoDB'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Mobile & Desktop',
      description: 'React Native, Flutter, Electron, PWA',
      technologies: ['React Native', 'Flutter', 'Electron', 'PWA'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'DevOps & Cloud',
      description: 'Docker, AWS, Vercel, GitHub Actions, Firebase',
      technologies: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Firebase'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI & Data Science',
      description: 'Machine Learning, TensorFlow, Pandas, Jupyter',
      technologies: ['ML', 'TensorFlow', 'Pandas', 'Jupyter', 'Python'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Design & Animation',
      description: 'Figma, Framer Motion, GSAP, Three.js, Blender',
      technologies: ['Figma', 'Framer Motion', 'GSAP', 'Three.js', 'Blender'],
      color: 'from-pink-500 to-pink-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Compétences
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technologies et outils que je maîtrise pour créer des expériences web modernes et performantes.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${skill.color} text-white rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {skill.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {skill.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {skill.description}
              </p>

              {/* Technologies badges */}
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-primary-100 hover:text-primary-700 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection
