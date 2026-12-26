import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import config from './config'
import Envelope from './components/Envelope'
import Deck from './components/Deck'
import './styles.css'

function App() {
  const [ready, setReady] = useState(false)
  const [opened, setOpened] = useState(false)
  useEffect(() => {
    const images = [config.sisterPhoto, config.venuePhoto].filter(Boolean).map(src =>
      new Promise(done => { const i = new Image(); i.onload = i.onerror = done; i.src = src }))
    const timeout = new Promise(done => setTimeout(done, 3000))
    Promise.race([Promise.all([document.fonts.ready, ...images]), timeout]).then(() => setReady(true))
  }, [])
  if (!ready) return <p className="loading" role="status">Preparing your invitation</p>
  return opened ? <Deck /> : <Envelope onOpened={() => setOpened(true)} />
}
createRoot(document.getElementById('root')).render(<App />)
