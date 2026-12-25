import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// One particle cloud that morphs: sphere → knot → wave → cube → ring
const N = 6000, TAU = Math.PI * 2, r = Math.random
function shape(fn) {
  const a = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) a.set(fn(i), i * 3)
  return a
}
const shapes = [
  shape(i => { const y = 1 - 2 * (i + .5) / N, s = Math.sqrt(1 - y * y), t = i * 2.39996
    return [2.3 * s * Math.cos(t), 2.3 * y, 2.3 * s * Math.sin(t)] }),
  shape(i => { const t = i / N * TAU, k = 1.5 + .6 * Math.cos(3 * t)
    return [k * Math.cos(2*t) + r()*.25, k * Math.sin(2*t) + r()*.25, .9 * Math.sin(3*t) + r()*.25] }),
  shape(i => { const x = (i % 100) / 100 * 7 - 3.5, z = Math.floor(i / 100) / 60 * 5 - 2.5
    return [x, Math.sin(x * 1.8) * Math.cos(z * 2) * .7, z] }),
  shape(i => { const p = [r()*3.2-1.6, r()*3.2-1.6, r()*3.2-1.6]; p[i % 3] = i % 2 ? 1.6 : -1.6; return p }),
  shape(() => { const t = r() * TAU, k = 2.4 + r() * .35
    return [k * Math.cos(t), k * Math.sin(t), r() * .2] })
]

export default function Scene() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 100)
    cam.position.z = 7
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3))
    const palette = ['#22d3ee', '#a78bfa', '#f472b6', '#fbbf24'].map(c => new THREE.Color(c))
    const colors = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) palette[Math.floor(i / N * 4)].toArray(colors, i * 3)
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const mat = new THREE.PointsMaterial({ vertexColors: true, size: .028, transparent: true })
    const cloud = new THREE.Points(geo, mat)
    scene.add(cloud)
    const mouse = { x: 0, y: 0 }
    const move = e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5 }
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight)
      cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix()
    }
    resize(); addEventListener('resize', resize); addEventListener('pointermove', move)
    renderer.setAnimationLoop(time => {
      const max = document.documentElement.scrollHeight - innerHeight
      const p = Math.min(Math.max(scrollY / (max || 1), 0), 1)
      const target = shapes[Math.round(p * (shapes.length - 1))]
      const pos = geo.attributes.position.array
      for (let i = 0; i < pos.length; i++) pos[i] += (target[i] - pos[i]) * (calm ? 1 : .045)
      geo.attributes.position.needsUpdate = true
      if (!calm) {
        cloud.rotation.y = time * .00012 + mouse.x
        cloud.rotation.x += (mouse.y + .15 - cloud.rotation.x) * .05
      }
      const wide = innerWidth > 800
      cloud.position.x = wide ? 2 : 0
      mat.opacity = wide ? (p < .1 ? 1 : .5) : .3
      renderer.render(scene, cam)
    })
    return () => {
      renderer.setAnimationLoop(null)
      removeEventListener('resize', resize); removeEventListener('pointermove', move)
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return <div className="scene" ref={box} aria-hidden="true" />
}
