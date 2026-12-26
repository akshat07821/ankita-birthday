import { useRef } from 'react'
import gsap from 'gsap'
import config from '../config'
import useGestures from './useGestures'

export default function Envelope({ onOpened }) {
  const root = useRef(), busy = useRef(false)
  const open = () => {
    if (busy.current) return
    busy.current = true
    const q = gsap.utils.selector(root)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches)
      return gsap.to(root.current, { opacity: 0, duration: .4, onComplete: onOpened })
    gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: onOpened })
      .to(q('.envelope'), { y: -18, rotateX: 10, rotateY: -8, duration: .7 })
      .to(q('.seal-l'), { x: -24, rotate: -18, opacity: 0, duration: .6 })
      .to(q('.seal-r'), { x: 24, rotate: 18, opacity: 0, duration: .6 }, '<')
      .to(q('.caption'), { opacity: 0, duration: .4 }, '<')
      .to(q('.flap'), { rotateX: 180, duration: 1 })
      .set(q('.flap'), { zIndex: 1 })
      .to(q('.envelope'), { rotateX: 0, rotateY: 0, y: 70, duration: .7 })
      .to(q('.letter'), { yPercent: -72, duration: 1.1 }, '<')
      .set(q('.letter'), { zIndex: 6 })
      .to(q('.letter'), { yPercent: -18, scale: 1.35, duration: .9 })
      .to(q('.envelope'), { scale: 1.8, duration: 1, ease: 'power3.in' })
      .to(root.current, { opacity: 0, duration: .5 }, '-=.5')
  }
  useGestures(dir => dir > 0 && open())
  return (
    <main className="scene" ref={root}>
      <button className="envelope" onClick={open} aria-label="Open your invitation">
        <span className="back" />
        <span className="letter paper"><em>You’re Invited</em></span>
        <span className="pocket" />
        <span className="flap" />
        {['l', 'r'].map(s => <span key={s} className={`seal seal-${s}`}><b>{config.monogram}</b></span>)}
      </button>
      <div className="caption"><h1>An Invitation Awaits You</h1><p>Tap to Open</p></div>
    </main>
  )
}
