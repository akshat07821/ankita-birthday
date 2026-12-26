import { useEffect, useRef } from 'react'
// Calls onStep(+1 | -1) once per wheel gesture, swipe or key press.
export default function useGestures(onStep) {
  const step = useRef(onStep)
  step.current = onStep
  useEffect(() => {
    let used = false, quiet, start = null
    // Let a tall card scroll to its edge before changing cards.
    const atEdge = (target, dir) => {
      const el = target.closest?.('.face')
      if (!el) return true
      return dir > 0 ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2 : el.scrollTop <= 1
    }
    const wheel = e => {
      clearTimeout(quiet)
      quiet = setTimeout(() => (used = false), 220)
      const dir = Math.sign(e.deltaY)
      if (used || Math.abs(e.deltaY) < 12 || !atEdge(e.target, dir)) return
      used = true
      step.current(dir)
    }
    const down = e => {
      const t = e.touches[0]
      start = { x: t.clientX, y: t.clientY, next: atEdge(e.target, 1), prev: atEdge(e.target, -1) }
    }
    const up = e => {
      if (!start) return
      const t = e.changedTouches[0], dx = start.x - t.clientX, dy = start.y - t.clientY
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
      const allowed = d === dx || (d > 0 ? start.next : start.prev)
      if (Math.abs(d) > 50 && allowed) step.current(Math.sign(d))
      start = null
    }
    const key = e => {
      if (e.repeat) return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) step.current(1)
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) step.current(-1)
    }
    const events = { wheel, touchstart: down, touchend: up, keydown: key }
    Object.entries(events).forEach(([n, f]) => window.addEventListener(n, f, { passive: true }))
    return () => Object.entries(events).forEach(([n, f]) => window.removeEventListener(n, f))
  }, [])
}
