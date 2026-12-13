import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0.2, 7.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    group.position.set(0, 0, 0)
    scene.add(group)

    const gold = new THREE.MeshStandardMaterial({
      color: 0xf0b429,
      metalness: 0.45,
      roughness: 0.28,
    })
    const navy = new THREE.MeshStandardMaterial({
      color: 0x1d4f86,
      metalness: 0.25,
      roughness: 0.35,
    })
    const ice = new THREE.MeshStandardMaterial({
      color: 0xf7f3ea,
      metalness: 0.1,
      roughness: 0.4,
    })

    const shapes: THREE.Mesh[] = []
    const cubeGeo = new THREE.BoxGeometry(0.85, 0.85, 0.85)
    const positions: Array<[number, number, number, THREE.Material]> = [
      [-1.35, 0.55, 0.2, gold],
      [0, -0.15, 0.55, ice],
      [1.35, 0.7, -0.1, navy],
    ]

    positions.forEach(([x, y, z, material], index) => {
      const mesh = new THREE.Mesh(cubeGeo, material)
      mesh.position.set(x, y, z)
      mesh.rotation.set(0.4 + index * 0.2, 0.5, 0.15)
      group.add(mesh)
      shapes.push(mesh)
    })

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.045, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0xf0b429, metalness: 0.6, roughness: 0.25 }),
    )
    ring.rotation.x = 1.15
    group.add(ring)

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.03, 12, 70),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.35 }),
    )
    ringTwo.rotation.y = 0.8
    ringTwo.rotation.x = 0.4
    group.add(ringTwo)

    const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), gold)
    sphere.position.set(0.15, 1.45, 0.4)
    group.add(sphere)

    scene.add(new THREE.AmbientLight(0xffffff, 0.85))
    const key = new THREE.DirectionalLight(0xfff1c9, 2.1)
    key.position.set(3, 4, 6)
    scene.add(key)
    const fill = new THREE.PointLight(0x8eb7ff, 8, 18)
    fill.position.set(-3, -1, 3)
    scene.add(fill)

    const pointer = { x: 0, y: 0 }
    const onPointer = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointer)

    const resize = () => {
      const width = mount.clientWidth || 1
      const height = mount.clientHeight || 1
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(mount)

    let frame = 0
    const started = performance.now()
    const render = (now: number) => {
      const t = (now - started) / 1000
      if (!reduceMotion) {
        shapes.forEach((mesh, index) => {
          mesh.rotation.x = t * (0.35 + index * 0.08)
          mesh.rotation.y = t * (0.45 + index * 0.06)
          mesh.position.y = positions[index][1] + Math.sin(t * 1.2 + index) * 0.12
        })
        ring.rotation.z = t * 0.25
        ringTwo.rotation.z = -t * 0.32
        sphere.position.y = 1.45 + Math.sin(t * 1.6) * 0.16
        sphere.rotation.y = t * 0.6
        group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * 0.04
        group.rotation.x += (-pointer.y * 0.2 - group.rotation.x) * 0.04
      }
      renderer.render(scene, camera)
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      cubeGeo.dispose()
      ring.geometry.dispose()
      ringTwo.geometry.dispose()
      sphere.geometry.dispose()
      gold.dispose()
      navy.dispose()
      ice.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mountRef} className="hero-scene" aria-hidden="true" />
}
