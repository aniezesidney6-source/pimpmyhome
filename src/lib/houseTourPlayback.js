export default function mountHouseTour(hero) {
  const frameCount = 200
  const finalFrame = frameCount - 1
  const rooms = [
    { name: 'Living room', first: 37, last: 57 },
    { name: 'Dining room', first: 58, last: 88 },
    { name: 'Bedroom', first: 134, last: 159 },
    { name: 'Bathroom', first: 160, last: 200 },
  ]
  const stage = hero.querySelector('.house-tour__stage')
  const canvas = stage.querySelector('canvas')
  const intro = stage.querySelector('.house-tour__intro')
  const copy = intro.querySelector('.house-tour__copy')
  const cta = intro.querySelector('.house-tour__cta')
  const annotation = stage.querySelector('.house-tour__room')
  const context = canvas.getContext('2d', { alpha: false })
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  if (!context) {
    hero.style.setProperty('--travel', '0px')
    return
  }

  const listeners = new AbortController()
  const { signal } = listeners
  const decoded = new Map()
  const loading = new Set()
  const unavailable = new Set()
  const bufferSize = 25
  const simultaneousLoads = 6
  let requestedFrame = 0
  let paintedFrame = -1
  let direction = 1
  let animationFrame

  function update() {
    animationFrame = undefined
    if (reducedMotion.matches) {
      intro.style.opacity = ''
      copy.style.transform = ''
      intro.inert = false
      annotation.hidden = true
      canvas.removeAttribute('data-ready')
      paintedFrame = -1
      return
    }

    const bounds = hero.getBoundingClientRect()
    const travel = bounds.height - stage.getBoundingClientRect().height
    const progress = Math.min(1, Math.max(0, -bounds.top / Math.max(travel, 1)))
    const nextFrame = Math.round(progress * finalFrame)
    if (nextFrame !== requestedFrame) direction = Math.sign(nextFrame - requestedFrame)
    requestedFrame = nextFrame

    const fade = Math.min(1, progress * 20)
    intro.style.opacity = String((1 - fade) ** 1.5)
    copy.style.transform = `translate3d(0, ${-32 * fade}px, ${-270 * fade}px)`
    intro.inert = fade === 1

    drawClosestFrame()
    updateAnnotation()
    fillBuffer()
  }

  function updateAnnotation() {
    // Match the displayed frame even when rapid scrolling outruns decoding.
    const frame = paintedFrame + 1
    const room = rooms.find(({ first, last }) => frame >= first && frame <= last)
    annotation.hidden = !room
    if (!room) return

    const framesIn = frame - room.first + 1
    const framesOut = room.last === frameCount ? Infinity : room.last - frame + 1
    const reveal = Math.min(1, framesIn / 4, framesOut / 4)
    const opacity = reveal * reveal * (3 - 2 * reveal)
    if (annotation.textContent !== room.name) annotation.textContent = room.name
    annotation.style.opacity = String(opacity)
    annotation.style.transform = `translateY(${(1 - opacity) * 8}px)`
  }

  function scheduleUpdate() {
    if (!signal.aborted && animationFrame === undefined) animationFrame = requestAnimationFrame(update)
  }

  function drawClosestFrame() {
    if (!decoded.size) return

    let index = -1
    let closestDistance = Infinity
    for (const candidate of decoded.keys()) {
      const distance = Math.abs(candidate - requestedFrame)
      if (distance < closestDistance) {
        index = candidate
        closestDistance = distance
      }
    }

    // Keep the opening poster sharp while the initial frames load.
    if (requestedFrame === 0 && index !== 0) {
      canvas.removeAttribute('data-ready')
      paintedFrame = -1
      return
    }
    if (paintedFrame === index) return

    const image = decoded.get(index)
    const width = image.naturalWidth
    const height = image.naturalHeight
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    context.drawImage(image, 0, 0)
    canvas.setAttribute('data-ready', '')
    paintedFrame = index
  }

  function fillBuffer() {
    if (loading.size >= simultaneousLoads) return
    const candidates = [requestedFrame, finalFrame]
    const framesAhead = requestedFrame === 0 ? 8 : 16
    for (let offset = 1; offset <= framesAhead; offset++) {
      candidates.push(requestedFrame + offset * direction)
      if (offset <= 5) candidates.push(requestedFrame - offset * direction)
    }

    for (const index of candidates) {
      if (loading.size >= simultaneousLoads) break
      if (index < 0 || index >= frameCount || decoded.has(index) || loading.has(index) || unavailable.has(index)) continue
      loadFrame(index)
    }
  }

  async function loadFrame(index) {
    loading.add(index)
    try {
      const image = new Image()
      const name = String(index + 1).padStart(3, '0')
      image.src = `${import.meta.env.BASE_URL}house-tour/frames/${name}.jpg`
      await image.decode()
      if (signal.aborted) return

      decoded.set(index, image)
      if (decoded.size > bufferSize) {
        const evict = [...decoded.keys()]
          .filter((candidate) => candidate !== paintedFrame && candidate !== finalFrame)
          .sort((left, right) => Math.abs(right - requestedFrame) - Math.abs(left - requestedFrame))[0]
        decoded.delete(evict)
      }
    } catch {
      unavailable.add(index)
    } finally {
      loading.delete(index)
      scheduleUpdate()
    }
  }

  cta.addEventListener('click', (event) => {
    if (reducedMotion.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const travel = hero.getBoundingClientRect().height - stage.getBoundingClientRect().height
    const start = scrollY + hero.getBoundingClientRect().top
    stage.focus({ preventScroll: true })
    scrollTo({ top: start + travel * .085, behavior: 'smooth' })
  }, { signal })

  window.addEventListener('scroll', scheduleUpdate, { passive: true, signal })
  window.addEventListener('pageshow', scheduleUpdate, { signal })
  window.addEventListener('resize', scheduleUpdate, { signal })
  reducedMotion.addEventListener('change', scheduleUpdate, { signal })
  scheduleUpdate()

  return () => {
    listeners.abort()
    if (animationFrame !== undefined) cancelAnimationFrame(animationFrame)
    decoded.clear()
  }
}
