// Hero 3D « Tourniquet en construction » : au fil du scroll, tous les sites
// d'exemple se construisent ensemble, tuile par tuile, sur un tourniquet ; on le
// fait tourner (glisser, flèches, clic) pour choisir un site. Chaque site est
// affiché sans cadre, en grand, avec des coins arrondis.
//
// Ce module ne touche pas au DOM en dehors du conteneur reçu. Le composant
// Hero3D lit la progression du scroll et pilote le texte HTML.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// ---------- Réglages faciles à ajuster ----------
export const SETTINGS = {
  colors: {
    navy: '#0B111F',      // barre du navigateur (navy-900)
    blue: '#3B6CE0',      // lignes de construction (blue-glow)
    soft: '#6E8FE8',      // tuiles en vol, halo (blue-soft)
    metal: '#C9D2E3',     // cadre aluminium
  },
  tiles: { mobile: [10, 8], desktop: [16, 10] }, // colonnes × lignes par site
  maxPixelRatio: { mobile: 1.5, desktop: 1.5 },
  damping: 0.09,          // 0.05 = très amorti, 0.15 = plus nerveux
  // Plages du scroll (0 → 1 sur toute la section)
  build: [0.02, 0.2],       // tous les sites se construisent ensemble, dès le début du défilement
  autoSpin: 0.25,          // rotation automatique (sites par seconde) ; 0 pour la couper
  autoResume: 4000,         // reprise après une action du visiteur (ms)
  // Tourniquet
  ringStep: { mobile: 0.42, desktop: 0.5 }, // angle entre deux sites (radians)
  ringGap: { mobile: 1.08, desktop: 1.1 }, // distance entre deux sites (× largeur)
  cardWidth: { mobile: 0.86, desktop: 0.58 }, // largeur du site de face (part de l'écran)
  snap: 0.1,                // vitesse de retour sur un site après un glisser
}

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

const tileVertex = /* glsl */ `
  attribute vec3 aCenter;
  attribute vec4 aRand;
  uniform float uBuild;
  uniform vec2 uTile;
  varying vec2 vUv;
  varying vec2 vEdge;
  varying float vLocal;

  vec3 rotateAxis(vec3 v, vec3 k, float a) {
    float c = cos(a), s = sin(a);
    return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
  }

  void main() {
    // Chaque tuile a son propre départ : la vague part du coin haut gauche
    float local = clamp((uBuild - 0.12 - aRand.x * 0.5) / 0.36, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - local, 3.0);
    vec3 rel = position - aCenter;
    vEdge = rel.xy / uTile;
    vec3 axis = normalize(aRand.yzw * 2.0 - 1.0 + 0.001);
    rel = rotateAxis(rel * mix(0.35, 1.0, e), axis, (1.0 - e) * 2.6);
    vec3 start = aCenter + vec3((aRand.y - 0.5) * 3.2, (aRand.z - 0.5) * 2.4, 1.6 + aRand.w * 2.6);
    vec3 p = mix(start, aCenter, e) + rel;
    vUv = uv;
    vLocal = local;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const tileFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec4 uCrop;
  uniform vec3 uTint;
  uniform vec3 uLine;
  uniform float uOpacity;
  uniform vec2 uSize;
  uniform float uRadius;
  varying vec2 vUv;
  varying vec2 vEdge;
  varying float vLocal;

  void main() {
    vec3 img = texture2D(uMap, vUv * uCrop.xy + uCrop.zw).rgb;
    float reveal = smoothstep(0.55, 1.0, vLocal);
    // En vol : verre bleu ; en place : l'image du site
    vec3 col = mix(uTint * 0.6 + 0.02, img, reveal);
    float edge = step(0.46, max(abs(vEdge.x), abs(vEdge.y)));
    col = mix(col, uLine, edge * (1.0 - reveal) * 0.9);
    float alpha = smoothstep(0.0, 0.22, vLocal) * uOpacity;
    if (uRadius > 0.0) {
      // coins arrondis et filet clair sur le bord (version sans cadre)
      vec2 q = abs((vUv - 0.5) * uSize) - (uSize * 0.5 - uRadius);
      float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
      float aa = fwidth(d);
      alpha *= 1.0 - smoothstep(-aa, aa, d);
      col = mix(col, vec3(1.0), smoothstep(-aa * 3.0, -aa * 1.2, d) * 0.22 * reveal);
    }
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`

function studioEnvironment(renderer) {
  const env = new THREE.Scene()
  env.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x1b2236, side: THREE.BackSide })))
  const panel = (w, h, k, pos, ry = 0, rx = 0, tint = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(k), side: THREE.DoubleSide }))
    m.position.set(...pos); m.rotation.set(rx, ry, 0); env.add(m)
  }
  panel(10, 3, 5, [0, 9, 0], 0, Math.PI / 2)
  panel(3, 8, 3.2, [-9, 1, 3], Math.PI / 2)
  panel(2.5, 8, 2.2, [9, 0, -1], -Math.PI / 2, 0, 0x9db4ff)
  panel(8, 1.2, 2.4, [0, -3, 9], Math.PI)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const tex = pmrem.fromScene(env, 0.04).texture
  pmrem.dispose()
  env.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
  return tex
}

function haloTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.45, 'rgba(255,255,255,0.3)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

// Une image découpée en tuiles : une seule géométrie, un seul appel de dessin
function tileGeometry(W, H, cols, rows, seed) {
  let s = seed
  const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
  const n = cols * rows
  const pos = new Float32Array(n * 12), uv = new Float32Array(n * 8)
  const center = new Float32Array(n * 12), rnd = new Float32Array(n * 16)
  const idx = []
  const tw = W / cols, th = H / rows
  let k = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++, k++) {
      const x0 = -W / 2 + c * tw, y1 = H / 2 - r * th
      const cx = x0 + tw / 2, cy = y1 - th / 2
      const quad = [[x0, y1 - th], [x0 + tw, y1 - th], [x0 + tw, y1], [x0, y1]]
      // ordre de la vague : diagonale haut gauche → bas droite, un peu de hasard
      const order = Math.min(1, ((c / cols) * 0.55 + (r / rows) * 0.45) * 0.85 + rand() * 0.15)
      const rr = [order, rand(), rand(), rand()]
      quad.forEach(([x, y], v) => {
        const i = k * 4 + v
        pos.set([x, y, 0], i * 3)
        uv.set([(x + W / 2) / W, (y + H / 2) / H], i * 2)
        center.set([cx, cy, 0], i * 3)
        rnd.set(rr, i * 4)
      })
      const b = k * 4
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  g.setAttribute('aCenter', new THREE.BufferAttribute(center, 3))
  g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4))
  g.setIndex(idx)
  return g
}

// Lignes de construction : la grille des tuiles et le contour
function gridGeometry(W, H, cols, rows) {
  const pts = []
  for (let c = 0; c <= cols; c++) { const x = -W / 2 + (c * W) / cols; pts.push(x, -H / 2, 0, x, H / 2, 0) }
  for (let r = 0; r <= rows; r++) { const y = -H / 2 + (r * H) / rows; pts.push(-W / 2, y, 0, W / 2, y, 0) }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  return g
}

export function createHeroScene(container, { mobile, images }) {
  const C = SETTINGS.colors
  const [cols, rows] = mobile ? SETTINGS.tiles.mobile : SETTINGS.tiles.desktop
  const W = 4, H = mobile ? 3.05 : 2.5, bar = 0.24, bezel = 0.08 // plus haut sur mobile
  const step = mobile ? SETTINGS.ringStep.mobile : SETTINGS.ringStep.desktop
  const R = (W * (mobile ? SETTINGS.ringGap.mobile : SETTINGS.ringGap.desktop)) / Math.sin(step)
  const count = images.length
  const framed = false // true : site posé dans un cadre de navigateur en aluminium

  // ---------- Renderer (canvas créé ici, supprimé au nettoyage) ----------
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'hero3d-canvas'
  container.appendChild(canvas)
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping

  const scene = new THREE.Scene()
  if (framed) scene.environment = studioEnvironment(renderer) // reflets du cadre
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 10)
  const key = new THREE.DirectionalLight(0xffffff, 1.2)
  key.position.set(3, 5, 6)
  const rim = new THREE.DirectionalLight(C.soft, 1)
  rim.position.set(-5, 2, -4)
  scene.add(key, rim)

  const world = new THREE.Group()
  scene.add(world)

  const owned = { geos: [], mats: [], texs: [] }
  let disposed = false
  const keep = (list, x) => { owned[list].push(x); return x }

  // Pièces partagées par tous les cadres
  const frameGeo = framed ? keep('geos', new RoundedBoxGeometry(W + bezel * 2, H + bar + bezel * 2, 0.1, 4, 0.08)) : null
  const barGeo = framed ? keep('geos', new RoundedBoxGeometry(W, bar, 0.02, 2, 0.04)) : null
  const dotGeo = framed ? keep('geos', new THREE.CircleGeometry(0.035, 16)) : null
  const scanGeo = keep('geos', new THREE.PlaneGeometry(W * 1.04, 0.025))
  const gridGeo = keep('geos', gridGeometry(W, H, cols, rows))
  const haloTex = keep('texs', haloTexture())
  const halo = new THREE.Mesh(keep('geos', new THREE.PlaneGeometry(1, 1)), keep('mats', new THREE.MeshBasicMaterial({ map: haloTex, color: C.blue, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })))
  halo.scale.set(W * 2.6, H * 2.6, 1)
  halo.position.z = -1
  world.add(halo)

  let stillMode = false
  const imageLoads = []
  const cards = images.map((src, i) => {
    const group = new THREE.Group()
    let metal = null, barMat = null, dotMat = null, frame = null
    if (framed) {
      metal = keep('mats', new THREE.MeshPhysicalMaterial({ color: C.metal, metalness: 1, roughness: 0.3, clearcoat: 0.4, transparent: true, opacity: 0 }))
      barMat = keep('mats', new THREE.MeshPhysicalMaterial({ color: C.navy, roughness: 0.2, clearcoat: 1, envMapIntensity: 0.4, transparent: true, opacity: 0 }))
      dotMat = keep('mats', new THREE.MeshBasicMaterial({ color: C.soft, transparent: true, opacity: 0 }))
      frame = new THREE.Mesh(frameGeo, metal)
      frame.position.y = bar / 2
      const barMesh = new THREE.Mesh(barGeo, barMat)
      barMesh.position.set(0, H / 2 + bar / 2, 0.06)
      group.add(frame, barMesh)
      for (let d = 0; d < 3; d++) {
        const dot = new THREE.Mesh(dotGeo, dotMat)
        dot.position.set(-W / 2 + 0.16 + d * 0.11, H / 2 + bar / 2, 0.075)
        group.add(dot)
      }
    }
    // Fond de l'écran : verre sombre sous les tuiles (mobile). Sans cadre, ce
    // plan reste invisible et sert seulement à détecter le clic.
    const screenMat = keep('mats', new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, opacity: 0, visible: framed }))
    const screen = new THREE.Mesh(keep('geos', new THREE.PlaneGeometry(W, H)), screenMat)
    screen.position.z = 0.052
    group.add(screen)

    // Image décodée hors du fil principal (img.decode), puis envoyée à la carte
    // graphique avant l'apparition : pas d'à-coup pendant le défilement.
    const tex = keep('texs', new THREE.Texture())
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    const img = new Image()
    img.decoding = 'async'
    img.src = src
    // chargée puis décodée hors du fil principal ; l'envoi à la carte graphique
    // se fait plus tard, une image à la fois (voir « ready »)
    const decoded = new Promise((res) => { img.onload = res; img.onerror = res })
      .then(() => (img.decode ? img.decode().catch(() => {}) : null))
    imageLoads.push({ decoded, apply() {
      if (disposed || !img.naturalWidth) return
      tex.image = img
      tex.needsUpdate = true
      renderer.initTexture(tex)
      // recadrage « cover » : on garde le haut de la page
      const ar = img.naturalWidth / img.naturalHeight, target = W / H
      if (ar < target) { const sy = ar / target; uniforms.uCrop.value.set(1, sy, 0, 1 - sy) }
      else { const sx = target / ar; uniforms.uCrop.value.set(sx, 1, (1 - sx) / 2, 0) }
      if (stillMode) draw(0, true) // image fixe : on redessine quand la photo arrive
    } })
    const uniforms = {
      uMap: { value: tex },
      uCrop: { value: new THREE.Vector4(1, 1, 0, 0) },
      uBuild: { value: 0 },
      uOpacity: { value: 1 },
      uTile: { value: new THREE.Vector2(W / cols, H / rows) },
      uTint: { value: new THREE.Color(C.soft) },
      uLine: { value: new THREE.Color(C.soft).multiplyScalar(1.4) },
      uSize: { value: new THREE.Vector2(W, H) },
      uRadius: { value: framed ? 0 : 0.09 },
    }
    const tileMat = keep('mats', new THREE.ShaderMaterial({ uniforms, vertexShader: tileVertex, fragmentShader: tileFragment, transparent: true, toneMapped: false }))
    const tiles = new THREE.Mesh(keep('geos', tileGeometry(W, H, cols, rows, 17 + i * 101)), tileMat)
    tiles.position.z = 0.056
    tiles.frustumCulled = false // les tuiles volent hors de la boîte englobante
    group.add(tiles)

    const gridMat = keep('mats', new THREE.LineBasicMaterial({ color: C.soft, transparent: true, opacity: 0 }))
    const grid = new THREE.LineSegments(gridGeo, gridMat)
    grid.position.z = 0.054
    group.add(grid)

    const scanMat = keep('mats', new THREE.MeshBasicMaterial({ color: C.soft, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }))
    const scan = new THREE.Mesh(scanGeo, scanMat)
    scan.position.z = 0.09
    group.add(scan)

    world.add(group)
    const hit = frame || screen
    hit.userData.card = i
    return { group, hit, metal, barMat, dotMat, screenMat, uniforms, gridMat, scan, scanMat, tiles }
  })

  const view = { cardPx: 300 }

  // ---------- Placement selon la taille de l'écran ----------
  function resize(layoutPx) {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? SETTINGS.maxPixelRatio.mobile : SETTINGS.maxPixelRatio.desktop))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const visW = visH * camera.aspect
    const perPx = visH / h
    const top = (layoutPx?.top ?? 90) + 16
    const bottom = h - (layoutPx?.bottom ?? 160) - 16
    const avail = Math.max(120, bottom - top) * perPx
    const cardH = framed ? H + bar + bezel * 2 : H
    const cardW = framed ? W + bezel * 2 : W
    const s = Math.min(avail * 0.92 / cardH, visW * (mobile ? SETTINGS.cardWidth.mobile : SETTINGS.cardWidth.desktop) / cardW, 2.2)
    world.scale.setScalar(s)
    world.position.y = (h / 2 - (top + bottom) / 2) * perPx
    view.cardPx = (W * s) / perPx
  }

  // ---------- Tourniquet : état et image ----------
  let target = 0
  let progress = 0
  let rot = 0        // position du tourniquet, en nombre de sites
  let snap = 0       // site sur lequel il revient se poser
  let dragging = false
  let lastTime = 0
  let lastAction = -Infinity
  let hold = false
  let autoVel = 0
  const buildDone = SETTINGS.build[0] + (SETTINGS.build[1] - SETTINGS.build[0]) * 0.8
  const touch = () => { lastAction = performance.now() }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const info = { p: 0, index: 0, built: 0 }
  const mod = (a, n) => ((a % n) + n) % n
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()

  function draw(time, still) {
    const p = progress
    const t = still ? 0 : time * 0.001
    const front = mod(Math.round(rot), count)
    // une seule construction, la même pour tous les sites
    const b = still ? 1 : smooth(SETTINGS.build[0], SETTINGS.build[1], p)
    const shellIn = easeOut(smooth(0, 0.25, b))
    cards.forEach((c, i) => {
      // position sur l'anneau, en boucle : -n/2 ≤ d < n/2
      const d = mod(i - rot + count / 2, count) - count / 2
      const a = d * step
      const far = smooth(1.45, 1.95, Math.abs(d))   // derrière le tourniquet : s'efface
      const shell = shellIn * (1 - far)

      c.group.visible = (shell > 0.002 || b > 0.002) && far < 0.999
      c.group.position.set(R * Math.sin(a), still ? 0 : Math.sin(t * 0.8 + i * 1.7) * 0.03, R * (Math.cos(a) - 1))
      c.group.rotation.y = a
      c.group.scale.setScalar((0.9 + 0.1 * shell) * (1 - 0.06 * Math.min(1, Math.abs(d))))
      if (framed) {
        c.metal.opacity = shell
        c.barMat.opacity = shell
        c.dotMat.opacity = shell * 0.9
        c.screenMat.opacity = shell * 0.95
      }
      c.uniforms.uBuild.value = b
      c.uniforms.uOpacity.value = 1 - far
      c.gridMat.opacity = smooth(0.02, 0.2, b) * (1 - smooth(0.7, 0.95, b)) * 0.45 * (1 - far)
      const sweep = smooth(0.1, 0.9, b)
      c.scan.position.y = H / 2 - sweep * H
      c.scanMat.opacity = Math.sin(Math.PI * sweep) * 0.85 * (1 - far)
    })

    halo.material.opacity = 0.2 * smooth(0.02, 0.16, p) + (still ? 0.2 : 0)
    world.rotation.y = pointer.x * 0.05
    world.rotation.x = pointer.y * 0.04
    camera.position.z = 10 - smooth(0.02, 0.2, p) * 0.6
    renderer.render(scene, camera)
    info.p = p; info.index = front; info.built = b
    return info
  }

  // Préparation avant la première image : shaders compilés et images envoyées
  // à la carte graphique, pour que l'arrivée sur la page ne fige pas l'écran.
  // Chaque étape lourde a sa propre tâche : le navigateur garde la main entre
  // deux étapes et la page ne se fige pas (important sur iPhone).
  const pause = () => new Promise((r) => setTimeout(r, 32))
  const ready = (async () => {
    await pause()
    try { await renderer.compileAsync(scene, camera) } catch { /* compilation à la volée */ }
    for (const it of imageLoads) {
      await Promise.race([it.decoded, new Promise((r) => setTimeout(r, 5000))])
      if (disposed) return
      await pause()
      it.apply()
    }
  })()

  const redrawIfStill = () => { if (stillMode) { rot = snap; draw(0, true) } }

  return {
    ready,
    setTarget(v) { target = v },
    setPointer(x, y) { pointer.tx = x; pointer.ty = y },
    jump(v) { target = progress = v },
    tick(time) {
      // amortis calés sur le temps : même vitesse à 30, 60 ou 120 images/s
      const dt = Math.min(100, lastTime ? time - lastTime : 16.7) / 16.7
      lastTime = time
      const k = (base) => 1 - Math.pow(1 - base, dt)
      progress += (target - progress) * k(SETTINGS.damping)
      if (Math.abs(target - progress) < 0.0005) progress = target
      pointer.x += (pointer.tx - pointer.x) * k(0.06)
      pointer.y += (pointer.ty - pointer.y) * k(0.06)
      // Rotation lente automatique, une fois tous les sites construits
      const wantsSpin = !dragging && !hold && progress >= buildDone && time - lastAction > SETTINGS.autoResume
      autoVel += ((wantsSpin ? SETTINGS.autoSpin : 0) - autoVel) * k(0.025)
      if (autoVel > 0.0005) snap += autoVel * dt * 0.0167
      else if (!dragging && snap !== Math.round(snap)) snap = Math.round(snap)
      if (!dragging) {
        rot += (snap - rot) * k(SETTINGS.snap)
        if (Math.abs(snap - rot) < 0.0005) rot = snap
      }
      return draw(time, false)
    },
    renderStill() { stillMode = true; rot = snap; return draw(0, true) },
    // ---- Interaction ----
    get cardPx() { return view.cardPx },
    get front() { return mod(Math.round(snap), count) },
    dragStart() { dragging = true; touch(); autoVel = 0 },
    setHold(v) { hold = v },
    dragBy(deltaSites) { rot += deltaSites; touch(); if (stillMode) draw(0, true) },
    dragEnd(velocity) {
      dragging = false
      touch()
      // l'élan projette le tourniquet, puis il se pose sur le site le plus proche
      snap = Math.round(rot + THREE.MathUtils.clamp(velocity * 9, -2, 2))
      redrawIfStill()
    },
    step(delta) { touch(); autoVel = 0; snap = Math.round(snap) + delta; redrawIfStill() },
    goTo(index) {
      touch(); autoVel = 0
      const cur = mod(Math.round(snap), count)
      let delta = mod(index - cur, count)
      if (delta > count / 2) delta -= count
      snap = Math.round(snap) + delta
      redrawIfStill()
    },
    /** Site sous le pointeur (coordonnées écran), ou -1 */
    pick(clientX, clientY) {
      const r = canvas.getBoundingClientRect()
      ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      const hit = raycaster.intersectObjects(cards.filter((c) => c.group.visible).map((c) => c.hit), false)[0]
      return hit ? hit.object.userData.card : -1
    },
    resize,
    dispose() {
      disposed = true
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
