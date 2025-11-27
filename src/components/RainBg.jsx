import { useRef, useEffect } from 'react'
import * as THREE from 'three'

function RainBg({ intensity }) {

  const mountRef = useRef(null)
  const reqId = useRef(null)

  useEffect(() => {

    const el = mountRef.current
    const w = window.innerWidth
    const h = window.innerHeight

    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(60, w / h, 1, 1000)
    cam.position.z = 1
    cam.rotation.x = 1.16
    cam.rotation.y = -0.12
    cam.rotation.z = 0.27

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(w, h)
    renderer.setClearColor(0x0a0a0f, 1)

    el.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0x555555)
    scene.add(ambient)

    const dLight = new THREE.DirectionalLight(0xffeedd, 0.3)
    dLight.position.set(0, 0, 1)
    scene.add(dLight)

    const flash = new THREE.PointLight(0x4a7c9b, 30, 500, 1.7)
    flash.position.set(200, 300, 100)
    scene.add(flash)

    const rainCnt = Math.floor(400 * (intensity || 1))
    const rainGeo = new THREE.BufferGeometry()
    const positions = []
    const velocities = []

    for (let i = 0; i < rainCnt; i++) {
      const x = Math.random() * 400 - 200
      const y = Math.random() * 500 - 250
      const z = Math.random() * 400 - 200

      positions.push(x, y, z)
      velocities.push(0.2 + Math.random() * 0.3)
    }

    rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))

    const rainMat = new THREE.PointsMaterial({
      color: 0x8ec8e8,
      size: 0.6,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    })

    const rain = new THREE.Points(rainGeo, rainMat)
    scene.add(rain)

    const cloudGeo = new THREE.PlaneGeometry(500, 500)
    const loader = new THREE.TextureLoader()

    const cloudParticles = []

    loader.load('https://raw.githubusercontent.com/navin-navi/codepen-assets/master/images/smoke.png', (tex) => {
      const cloudMat = new THREE.MeshLambertMaterial({
        map: tex,
        transparent: true,
        opacity: 0.4
      })

      for (let i = 0; i < 20; i++) {
        const cloud = new THREE.Mesh(cloudGeo, cloudMat)
        cloud.position.set(
          Math.random() * 800 - 400,
          500,
          Math.random() * 500 - 450
        )
        cloud.rotation.x = 1.16
        cloud.rotation.y = -0.12
        cloud.rotation.z = Math.random() * 360
        cloud.material.opacity = 0.4
        cloudParticles.push(cloud)
        scene.add(cloud)
      }
    })

    const animate = () => {
      reqId.current = requestAnimationFrame(animate)

      cloudParticles.forEach(c => {
        c.rotation.z -= 0.001
      })

      const posArr = rain.geometry.attributes.position.array
      const spd = 0.2 + (intensity || 1) * 0.15

      for (let i = 0; i < rainCnt; i++) {
        posArr[i * 3 + 1] -= spd * velocities[i]

        if (posArr[i * 3 + 1] < -200) {
          posArr[i * 3 + 1] = 200
        }
      }

      rain.geometry.attributes.position.needsUpdate = true

      if (Math.random() > 0.96) {
        flash.power = 50 + Math.random() * 300
      }

      renderer.render(scene, cam)
    }

    animate()

    const handleResize = () => {
      const nw = window.innerWidth
      const nh = window.innerHeight
      cam.aspect = nw / nh
      cam.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(reqId.current)
      if (el && renderer.domElement) {
        el.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }

  }, [intensity])

  return <div ref={mountRef} className="rain-bg" />
}

export default RainBg
