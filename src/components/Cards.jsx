import config from '../config'
import Photo from './Photo'

function Action({ href, children }) {
  return href
    ? <a className="btn" href={href} target={href.startsWith('tel') ? undefined : '_blank'} rel="noreferrer">{children}</a>
    : <button className="btn" disabled title="Add this detail in src/config.js">{children}</button>
}
export function About() {
  return <>
    <Photo src={config.sisterPhoto} alt="Her photograph" className="portrait" />
    <h2>A Little Something About Her</h2>
    <h3>{config.sisterName}</h3>
    <p>{config.introduction}</p>
  </>
}
export function Venue() {
  return <>
    <h2>The Celebration Awaits</h2>
    <Photo src={config.venuePhoto} alt="Venue photograph" />
    <h3>{config.venueName}</h3>
    <p>{config.address}</p>
    <p className="when">{config.date}<br />{config.time}</p>
    <Action href={config.mapsUrl}>View Location</Action>
  </>
}
export function Invite() {
  const wa = config.whatsapp && `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(config.rsvpMessage)}`
  return <>
    <h2>You’re Invited</h2>
    <p>{config.invitation}</p>
    <p>{config.phoneDisplay}</p>
    <Action href={wa}>RSVP on WhatsApp</Action>
    <Action href={config.phone && `tel:${config.phone}`}>Contact Us</Action>
    <p className="sign">With Love<br /><em>{config.signature}</em></p>
  </>
}
