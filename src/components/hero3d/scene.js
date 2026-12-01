// Hero 3D « L'atelier de verre » : des fragments d'interface en verre et en laque
// flottent, s'assemblent dans un écran en aluminium au fil du scroll, puis
// l'écran pivote face caméra et révèle NOVARA.
//
// Ce module ne touche pas au DOM en dehors du conteneur reçu. Il renvoie
// { setTarget, render, resize, dispose } ; le composant Hero3D pilote le reste.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// ---------- Réglages faciles à ajuster ----------
export const SETTINGS = {
  colors: {
    navy: '#0B111F',      // fond de l'écran (navy-900)
    blue: '#3B6CE0',      // bouton, accents (blue-glow)
    soft: '#6E8FE8',      // verre, NOVARA (blue-soft)
    deep: '#2D57C2',      // profondeur du lettrage (blue-deep)
    ink: '#E8ECF4',       // lignes de titre (blanc cassé)
    muted: '#9AA5B8',     // lignes de texte (slate-body)
    metal: '#C9D2E3',     // cadre aluminium
  },
  maxPixelRatio: { mobile: 1.5, desktop: 1.75 },
  damping: 0.09,          // 0.05 = très amorti, 0.15 = plus nerveux
  // Plages du scroll (0 → 1 sur toute la section)
  phases: {
    assemble: [0.1, 0.58],  // les fragments rejoignent l'écran
    pivot: [0.56, 0.76],    // l'écran se tourne face caméra
    reveal: [0.7, 0.86],    // le contenu s'efface, NOVARA apparaît
  },
  stillFrame: 0.62,       // image fixe (mouvement réduit) : écran assemblé, de trois quarts
}

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Maquettes de page, en unités « écran » (origine au centre, y vers le haut).
// kind : bar (verre clair), img (verre bleu), title (laque blanche),
//        text (laque grise), btn (laque bleue)
const DESKTOP = {
  w: 4.8, h: 3.0,
  parts: [
    ['bar', 0, 1.22, 4.4, 0.2],
    ['btn', 1.86, 1.22, 0.5, 0.12],
    ['title', -1.05, 0.62, 2.1, 0.22],
    ['title', -1.3, 0.3, 1.6, 0.22],
    ['text', -1.15, -0.02, 1.9, 0.07],
    ['text', -1.3, -0.16, 1.6, 0.07],
    ['text', -1.45, -0.3, 1.3, 0.07],
    ['btn', -1.62, -0.6, 0.86, 0.24],
    ['img', 1.12, 0.12, 1.86, 1.42],
    ['img', -1.52, -1.12, 1.26, 0.56],
    ['img', 0, -1.12, 1.26, 0.56],
    ['img', 1.52, -1.12, 1.26, 0.56],
    ['text', -1.66, -1.02, 0.7, 0.06],
    ['text', -0.14, -1.02, 0.7, 0.06],
    ['text', 1.38, -1.02, 0.7, 0.06],
    ['text', -1.76, -1.18, 0.5, 0.05],
    ['text', -0.24, -1.18, 0.5, 0.05],
    ['text', 1.28, -1.18, 0.5, 0.05],
  ],
  word: 3.5,
}
const MOBILE = {
  w: 2.3, h: 4.2,
  parts: [
    ['bar', 0, 1.82, 2.0, 0.2],
    ['title', -0.1, 1.28, 1.7, 0.2],
    ['title', -0.3, 1.0, 1.3, 0.2],
    ['text', -0.12, 0.72, 1.66, 0.07],
    ['text', -0.3, 0.58, 1.3, 0.07],
    ['btn', -0.42, 0.22, 1.06, 0.26],
    ['img', 0, -0.7, 1.9, 1.3],
    ['text', -0.3, -1.52, 1.3, 0.07],
    ['text', -0.48, -1.66, 0.94, 0.07],
    ['img', 0, -1.92, 1.9, 0.12],
  ],
  word: 1.8,
}

function studioEnvironment(renderer) {
  // Studio généré en code : pièce bleu nuit, quatre panneaux lumineux.
  const env = new THREE.Scene()
  env.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x1b2236, side: THREE.BackSide })))
  const panel = (w, h, k, pos, ry = 0, rx = 0, tint = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(k), side: THREE.DoubleSide }))
    m.position.set(...pos); m.rotation.set(rx, ry, 0); env.add(m)
  }
  panel(10, 3, 5, [0, 9, 0], 0, Math.PI / 2)          // plafonnier
  panel(3, 8, 3.2, [-9, 1, 3], Math.PI / 2)           // boîte à lumière gauche
  panel(2.5, 8, 2.2, [9, 0, -1], -Math.PI / 2, 0, 0x9db4ff) // contre-jour bleuté
  panel(8, 1.2, 2.4, [0, -3, 9], Math.PI)             // bande frontale
  const pmrem = new THREE.PMREMGenerator(renderer)
  const tex = pmrem.fromScene(env, 0.04).texture
  pmrem.dispose()
  env.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
  return tex
}

function wordTexture(fontFamily) {
  const c = document.createElement('canvas')
  c.width = 2048; c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height)
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'
  g.font = `700 340px ${fontFamily}`
  if ('letterSpacing' in g) g.letterSpacing = '24px'
  g.fillText('NOVARA', c.width / 2, c.height / 2 + 14)
  const t = new THREE.CanvasTexture(c)
  t.anisotropy = 4
  return t
}

function haloTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.45, 'rgba(255,255,255,0.35)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

export function createHeroScene(container, { mobile, fontFamily = '"Space Grotesk", sans-serif' }) {
  const C = SETTINGS.colors
  const layout = mobile ? MOBILE : DESKTOP

  // ---------- Renderer (canvas créé ici, supprimé au nettoyage) ----------
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'hero3d-canvas'
  container.appendChild(canvas)
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0

  const scene = new THREE.Scene()
  scene.environment = studioEnvironment(renderer)
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 10)
  const key = new THREE.DirectionalLight(0xffffff, 1.3)
  key.position.set(3, 5, 6)
  const rim = new THREE.DirectionalLight(C.soft, 1.1)
  rim.position.set(-5, 2, -4)
  scene.add(key, rim)

  const world = new THREE.Group()       // placement et échelle selon l'écran
  const device = new THREE.Group()      // l'écran qui pivote
  scene.add(world)
  world.add(device)

  // ---------- Matières ----------
  const owned = { geos: [], mats: [], texs: [] }
  const mat = (m) => { owned.mats.push(m); return m }
  const geo = (g) => { owned.geos.push(g); return g }

  const aluminium = mat(new THREE.MeshPhysicalMaterial({ color: C.metal, metalness: 1, roughness: 0.3, clearcoat: 0.4, clearcoatRoughness: 0.2, transparent: true }))
  const blackGlass = mat(new THREE.MeshPhysicalMaterial({ color: C.navy, metalness: 0.1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.2, transparent: true }))
  const fragMats = {
    bar: mat(new THREE.MeshPhysicalMaterial({ color: C.ink, metalness: 0.1, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.16 })),
    img: mat(new THREE.MeshPhysicalMaterial({ color: C.soft, metalness: 0.2, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, emissive: C.blue, emissiveIntensity: 0.12, transparent: true, opacity: 0.5 })),
    title: mat(new THREE.MeshPhysicalMaterial({ color: C.ink, metalness: 0.05, roughness: 0.28, clearcoat: 1, transparent: true })),
    text: mat(new THREE.MeshPhysicalMaterial({ color: C.muted, metalness: 0.05, roughness: 0.4, clearcoat: 0.6, transparent: true })),
    btn: mat(new THREE.MeshPhysicalMaterial({ color: C.blue, metalness: 0.25, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true })),
  }
  const baseOpacity = Object.fromEntries(Object.entries(fragMats).map(([k, m]) => [k, m.opacity]))

  // ---------- L'écran : cadre aluminium + dalle de verre noir ----------
  const frameDepth = 0.16, bezel = 0.12
  const frame = new THREE.Mesh(geo(new RoundedBoxGeometry(layout.w + bezel * 2, layout.h + bezel * 2, frameDepth, 4, 0.12)), aluminium)
  const glass = new THREE.Mesh(geo(new RoundedBoxGeometry(layout.w, layout.h, 0.02, 2, 0.05)), blackGlass)
  glass.position.z = frameDepth / 2 + 0.002
  const shell = new THREE.Group()
  shell.add(frame, glass)
  device.add(shell)

  // Halo bleu derrière l'écran
  const haloTex = haloTexture(); owned.texs.push(haloTex)
  const halo = new THREE.Mesh(geo(new THREE.PlaneGeometry(1, 1)), mat(new THREE.MeshBasicMaterial({ map: haloTex, color: C.blue, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })))
  halo.scale.set(layout.w * 2.2, layout.h * 2.2, 1)
  halo.position.z = -0.6
  device.add(halo)

  // ---------- Les fragments ----------
  const faceZ = frameDepth / 2 + 0.035
  let seed = 11
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
  // Ordre d'assemblage : du haut de la page vers le bas, comme une page qui se construit
  const sorted = [...layout.parts].sort((a, b) => b[2] - a[2])
  const n = sorted.length
  const frags = sorted.map(([kind, x, y, w, h], i) => {
    const d = kind === 'img' ? 0.05 : 0.035
    const mesh = new THREE.Mesh(geo(new RoundedBoxGeometry(w, h, d, 2, Math.min(0.04, h / 2.2, w / 2.2))), fragMats[kind])
    device.add(mesh)
    // Délais qui se resserrent : vague, pas métronome
    const order = i / (n - 1)
    const start = Math.pow(order, 0.8) * 0.55
    return {
      mesh,
      target: new THREE.Vector3(x, y, faceZ + d / 2),
      // positions de départ en unités normalisées (-1..1), mises à l'échelle au resize
      seedPos: new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, -0.6 + rand() * 1.1),
      start: new THREE.Vector3(),
      startQ: new THREE.Quaternion().setFromEuler(new THREE.Euler((rand() - 0.5) * 1.6, (rand() - 0.5) * 2.2, (rand() - 0.5) * 1.2)),
      delay: start,
      phase: rand() * Math.PI * 2,
    }
  })
  // Pas de fragment en plein centre au départ : ils encadrent le titre HTML
  frags.forEach((f) => {
    const p = f.seedPos
    const lane = mobile ? 0.62 : 0.45
    if (Math.abs(p.x) < lane) p.x = (p.x < 0 ? -1 : 1) * (lane + Math.abs(p.x) * (1 - lane))
    p.z -= 0.35 // plus loin au départ : plus petits, plus discrets derrière le texte
  })

  // ---------- NOVARA : lettrage métal, profondeur par couches ----------
  const wordTex = wordTexture(fontFamily); owned.texs.push(wordTex)
  const word = new THREE.Group()
  const wordGeo = geo(new THREE.PlaneGeometry(layout.word, layout.word / 4))
  const layers = 9
  const wordMats = []
  for (let i = 0; i < layers; i++) {
    const front = i === layers - 1
    const m = mat(new THREE.MeshPhysicalMaterial({
      color: front ? '#C3D1F8' : C.deep,
      metalness: front ? 0.7 : 0.9,
      roughness: front ? 0.2 : 0.35,
      emissive: front ? C.soft : C.blue,
      emissiveIntensity: front ? 0.55 : 0.18,
      clearcoat: front ? 1 : 0,
      alphaMap: wordTex,
      transparent: true,
      opacity: 0,
      depthWrite: front,
    }))
    wordMats.push(m)
    const plane = new THREE.Mesh(wordGeo, m)
    plane.position.z = i * 0.012
    word.add(plane)
  }
  word.position.z = faceZ
  device.add(word)

  // ---------- Placement selon la taille de l'écran ----------
  const view = { w: 1, h: 1, scale: 1 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

  function resize(layoutPx) {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? SETTINGS.maxPixelRatio.mobile : SETTINGS.maxPixelRatio.desktop))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    // Taille du monde visible au plan z = 0
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const visW = visH * camera.aspect
    const perPx = visH / h
    // Zone libre entre l'en-tête et le bouton final
    const top = (layoutPx?.top ?? 90) + 12
    const bottom = h - (layoutPx?.bottom ?? 150) - 12
    const avail = Math.max(120, bottom - top) * perPx
    const s = Math.min(avail * 0.9 / (layout.h + bezel * 2), visW * (mobile ? 0.8 : 0.62) / (layout.w + bezel * 2), 1.3)
    world.scale.setScalar(s)
    world.position.y = (h / 2 - (top + bottom) / 2) * perPx
    view.w = visW; view.h = visH; view.scale = s
    // Départs éparpillés sur toute la largeur visible
    frags.forEach((f) => {
      f.start.set(
        f.seedPos.x * (visW / 2) * 0.92 / s,
        f.seedPos.y * (visH / 2) * 0.8 / s - world.position.y / s,
        f.seedPos.z * 4,
      )
    })
  }

  // ---------- Image pour une progression donnée ----------
  let target = 0
  let progress = 0
  const P = SETTINGS.phases
  const tmpQ = new THREE.Quaternion()
  const restQ = new THREE.Quaternion()
  const tiltQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, -0.55, 0.04))
  const faceQ = new THREE.Quaternion()
  const eul = new THREE.Euler()

  function frame_(time, still) {
    const p = progress
    const assemble = clamp01((p - P.assemble[0]) / (P.assemble[1] - P.assemble[0]))
    const pivot = easeInOut(smooth(P.pivot[0], P.pivot[1], p))
    const reveal = smooth(P.reveal[0], P.reveal[1], p)
    const t = still ? 0 : time * 0.001

    // Écran : apparaît de la profondeur, de trois quarts, puis pivote face caméra
    const shellIn = easeOut(smooth(P.assemble[0] - 0.04, P.assemble[0] + 0.26, p))
    shell.scale.setScalar(0.86 + 0.14 * shellIn)
    shell.position.z = -1.6 * (1 - shellIn)
    aluminium.opacity = shellIn
    blackGlass.opacity = shellIn
    halo.material.opacity = 0.16 * shellIn + 0.22 * reveal

    tmpQ.copy(tiltQ)
    // le trois quarts « respire » légèrement pendant l'assemblage
    eul.set(0, (assemble - 0.5) * 0.18, 0)
    restQ.setFromEuler(eul)
    tmpQ.multiply(restQ)
    tmpQ.slerp(faceQ, pivot)
    // parallaxe pointeur (desktop) une fois l'écran face caméra
    eul.set(pointer.y * 0.08 * pivot, pointer.x * 0.14 * pivot, 0)
    restQ.setFromEuler(eul)
    tmpQ.multiply(restQ)
    device.quaternion.copy(tmpQ)
    device.position.y = still ? 0 : Math.sin(t * 0.8) * 0.03

    // Fragments : flottent, puis rejoignent leur place, puis s'effacent dans la dalle
    const fadeAll = 1 - smooth(0, 0.55, reveal)
    const presence = 0.35 + 0.65 * smooth(0, 0.5, assemble)
    for (const k in fragMats) fragMats[k].opacity = baseOpacity[k] * presence * fadeAll
    for (const f of frags) {
      const a = easeOut(clamp01((assemble - f.delay) / 0.45))
      const float = (1 - a) * (still ? 0 : 1)
      f.mesh.position.lerpVectors(f.start, f.target, a)
      f.mesh.position.x += Math.sin(t * 0.6 + f.phase) * 0.12 * float
      f.mesh.position.y += Math.cos(t * 0.5 + f.phase) * 0.1 * float
      f.mesh.position.z -= reveal * 0.05
      f.mesh.quaternion.slerpQuaternions(f.startQ, faceQ, a)
      if (float > 0) f.mesh.rotateZ(Math.sin(t * 0.4 + f.phase) * 0.12 * float)
      f.mesh.visible = fadeAll > 0.001
    }

    // NOVARA : monte de la dalle et prend la lumière
    const w = easeOut(smooth(0.4, 1, reveal))
    wordMats.forEach((m) => { m.opacity = w })
    word.position.z = faceZ - 0.12 * (1 - w)
    word.scale.setScalar(0.94 + 0.06 * w)
    word.visible = w > 0.001

    // Caméra : s'approche doucement pendant la séquence
    camera.position.z = 10 - smooth(0.1, 0.8, p) * 0.8
    renderer.render(scene, camera)
  }

  return {
    setTarget(v) { target = v },
    setPointer(x, y) { pointer.tx = x; pointer.ty = y },
    jump(v) { target = progress = v },
    /** Avance d'une image ; renvoie la progression amortie */
    tick(time) {
      progress += (target - progress) * SETTINGS.damping
      if (Math.abs(target - progress) < 0.0005) progress = target
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06
      frame_(time, false)
      return progress
    },
    renderStill(v) { progress = target = v; frame_(0, true) },
    resize,
    dispose() {
      owned.geos.forEach((g) => g.dispose())
      owned.mats.forEach((m) => m.dispose())
      owned.texs.forEach((t) => t.dispose())
      scene.environment?.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
