'use client'

import { useEffect, useRef } from 'react'

const ThreeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !canvasRef.current) return

    let scene: any, camera: any, renderer: any, particles: any
    let animationId: number

    const initThree = async () => {
      try {
        const THREE = await import('three')
        
        // Configuration Three.js
        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
        renderer = new THREE.WebGLRenderer({ 
          canvas: canvasRef.current!, 
          alpha: true,
          antialias: true
        })
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        // Création des particules 3D
        const geometry = new THREE.BufferGeometry()
        const particleCount = 1500
        const positions = new Float32Array(particleCount * 3)
        const colors = new Float32Array(particleCount * 3)

        for (let i = 0; i < particleCount * 3; i += 3) {
          positions[i] = (Math.random() - 0.5) * 20
          positions[i + 1] = (Math.random() - 0.5) * 20
          positions[i + 2] = (Math.random() - 0.5) * 20

          // Couleurs dégradées bleu
          colors[i] = 0.2 + Math.random() * 0.3     // R
          colors[i + 1] = 0.5 + Math.random() * 0.3 // G
          colors[i + 2] = 0.8 + Math.random() * 0.2 // B
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
        
        const material = new THREE.PointsMaterial({
          size: 0.03,
          transparent: true,
          opacity: 0.8,
          vertexColors: true,
          blending: THREE.AdditiveBlending
        })

        particles = new THREE.Points(geometry, material)
        scene.add(particles)

        camera.position.z = 10

        // Animation
        const animate = () => {
          animationId = requestAnimationFrame(animate)
          
          particles.rotation.x += 0.0005
          particles.rotation.y += 0.001
          
          // Animation des particules individuelles
          const positions = particles.geometry.attributes.position.array
          for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.002
          }
          particles.geometry.attributes.position.needsUpdate = true

          renderer.render(scene, camera)
        }
        animate()

        // Responsive
        const handleResize = () => {
          if (camera && renderer) {
            camera.aspect = window.innerWidth / window.innerHeight
            camera.updateProjectionMatrix()
            renderer.setSize(window.innerWidth, window.innerHeight)
          }
        }

        window.addEventListener('resize', handleResize)

        return () => {
          window.removeEventListener('resize', handleResize)
          if (animationId) cancelAnimationFrame(animationId)
          if (renderer) renderer.dispose()
        }
      } catch (error) {
        console.error('Erreur lors de l\'initialisation de Three.js:', error)
      }
    }

    initThree()

    return () => {
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}

export default ThreeBackground
