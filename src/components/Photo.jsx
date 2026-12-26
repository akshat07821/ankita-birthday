import { useState } from 'react'
export default function Photo({ src, alt, className = '' }) {
  const [state, setState] = useState('loading')
  return (
    <figure className={`photo ${className}`}>
      {src && state !== 'error'
        ? <img src={src} alt={alt} className={state} onLoad={() => setState('loaded')} onError={() => setState('error')} />
        : <span>{alt}</span>}
    </figure>
  )
}
