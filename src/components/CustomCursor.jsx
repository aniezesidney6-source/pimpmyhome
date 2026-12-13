import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const labelRef = useRef(null)

  useEffect(() => {
    const label = labelRef.current
    const pointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

    const hide = () => {
      label.hidden = true
    }

    const move = (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      const text = pointer.matches && event.pointerType === 'mouse' && target?.getAttribute('data-cursor')
      if (!text) {
        hide()
        return
      }

      if (label.textContent !== text) label.textContent = text
      label.style.transform = `translate(${event.clientX + 19}px, ${event.clientY + 21}px)`
      label.hidden = false
    }

    const leave = (event) => {
      if (!event.relatedTarget) hide()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave, { passive: true })
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('blur', hide)
    pointer.addEventListener('change', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('scroll', hide)
      window.removeEventListener('blur', hide)
      pointer.removeEventListener('change', hide)
    }
  }, [])

  return <span ref={labelRef} className="cursor-label u-meta" aria-hidden="true" hidden />
}
