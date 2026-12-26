import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import config from '../config'
import useGestures from './useGestures'
import { About, Venue, Invite } from './Cards'

const cards = [About, Venue, Invite]

// Shrinks a card, if needed, so the whole of it stays on screen.
function Fit({ children }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const el = ref.current, box = el.parentElement
    const fit = () => {
      const s = Math.min(1, (box.clientWidth - 24) / el.offsetWidth, (box.clientHeight - 24) / el.offsetHeight)
      el.style.transform = `translate(-50%, -50%) scale(${s})`
    }
    const watch = new ResizeObserver(fit)
    watch.observe(box)
    watch.observe(el)
    fit()
    return () => watch.disconnect()
  }, [])
  return <div className="fit" ref={ref}>{children}</div>
}

export default function Deck() {
  const [active, setActive] = useState(0)
  const root = useRef(), busy = useRef(false), first = useRef(true)
  const go = n => {
    if (busy.current || n === active || n < 0 || n >= cards.length) return
    busy.current = true
    setActive(n)
  }
  useGestures(dir => go(active + dir))

  useLayoutEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const slots = root.current.querySelectorAll('.slot')
    const pose = i => {
      if (i === active) return { autoAlpha: 1, y: 0, z: 0, rotateX: 0 }
      if (still) return { autoAlpha: 0, y: 0, z: 0, rotateX: 0 }
      return i < active
        ? { autoAlpha: 0, y: -90, z: -500, rotateX: 38 }
        : { autoAlpha: 0, y: innerHeight * .7, z: 80, rotateX: -24 }
    }
    if (first.current) {
      slots.forEach((el, i) => gsap.set(el, pose(i)))
      gsap.from(slots[0], { autoAlpha: 0, scale: .85, duration: still ? .3 : 1.2, ease: 'power3.out' })
      first.current = false
      return
    }
    slots.forEach((el, i) => gsap.to(el, {
      ...pose(i), duration: still ? .3 : 1.1, ease: 'power3.inOut', overwrite: true
    }))
    const unlock = gsap.delayedCall(still ? .3 : 1.1, () => (busy.current = false))
    return () => unlock.kill()
  }, [active])

  const tilt = e => {
    if (e.pointerType !== 'mouse') return
    root.current.style.setProperty('--ry', `${(e.clientX / innerWidth - .5) * 6}deg`)
    root.current.style.setProperty('--rx', `${(.5 - e.clientY / innerHeight) * 5}deg`)
  }
  const openMap = i => e => {
    if (i === 1 && config.mapsUrl && !e.target.closest('a,button'))
      window.open(config.mapsUrl, '_blank', 'noopener')
  }
  return (
    <main className="deck" ref={root} onPointerMove={tilt}>
      {cards.map((Card, i) => (
        <section className="slot" key={i} aria-hidden={i !== active}>
          <Fit><div className={`face paper ${i === 1 && config.mapsUrl ? 'clickable' : ''}`} onClick={openMap(i)}>
            <Card />
          </div></Fit>
        </section>
      ))}
    </main>
  )
}
