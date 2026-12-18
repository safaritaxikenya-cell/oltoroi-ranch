import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Login from './Login'
import { supabase } from './supabaseClient'
import './App.css'

const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Header({ session }) {
  return <header className="site-header"><Link className="brand" to="/" aria-label="Oltoroi ranch kenya home"><span className="brand-mark">ORK</span><span>OLTOROI <small>RANCH KENYA</small></span></Link><nav aria-label="Main navigation"><NavLink end to="/">Home</NavLink><NavLink to="/about">Our story</NavLink><NavLink to="/gallery">Available cattle</NavLink><NavLink to="/contact">Contact</NavLink></nav><Link className="header-cta" to={session ? "/admin" : "/login"}>{session ? "Ranch admin" : "Owner login"} <span>↗</span></Link></header>
}
function Footer() { return <footer className="footer"><Link className="brand footer-brand" to="/"><span className="brand-mark">ORK</span><span>OLTOROI <small>RANCH KENYA</small></span></Link><span>Raised with care. Ready for your ranch.</span><span>© 2025 Oltoroi ranch kenya</span></footer> }
function Home() {
  return <><section className="hero" style={{ '--hero-image': `url(${photo('photo-1500382017468-9049fed747ef', 2200)})` }}><div className="hero-content"><p className="eyebrow light">GOOD STOCK. GOOD PEOPLE.</p><h1>Raised right.<br /><em>Ready to roam.</em></h1><p className="hero-copy">Hardy, healthy cattle raised with care on the wide-open pastures of Oltoroi ranch kenya.</p><Link className="button button-gold" to="/gallery">Meet the herd <span>↗</span></Link></div><div className="hero-note"><span>01 / 03</span><span>EST. 1987 · CENTRAL TEXAS</span></div><div className="hero-seal">ROOTED<br />IN THE LAND<br /><b>✳</b></div></section><section className="intro section-wrap"><div><p className="eyebrow">A LITTLE MORE THAN CATTLE</p><h2>Good land makes<br />good <em>livestock.</em></h2></div><div className="intro-copy"><p>For three generations, we’ve believed the best cattle start with patient hands, healthy pastures, and a little room to roam.</p><Link className="text-link" to="/about">Get to know us <span>→</span></Link></div></section><section className="feature section-wrap"><div className="feature-image"><img src={photo('photo-1500595046743-cd271d694d30')} alt="Cattle grazing in a green pasture" /><span className="image-tag">THE OLTOROI WAY</span></div><div className="feature-copy"><p className="eyebrow">STRAIGHT FROM OUR PASTURES</p><h2>Strong stock.<br /><em>Sound values.</em></h2><p>We raise cattle we’re proud to put our name on: healthy, well-handled, and ready for their next chapter.</p><Link className="button button-dark" to="/gallery">See what’s available <span>↗</span></Link></div></section><section className="home-band"><span>FAMILY RAISED</span><i>✳</i><span>PASTURE PROVEN</span><i>✳</i><span>ALWAYS HONEST</span><i>✳</i><span>ROOTED IN TEXAS</span></section></>
}
function PageIntro({ label, title, detail }) { return <div className="page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{detail && <p>{detail}</p>}</div> }
function About() {
  return <><PageIntro label="OUR STORY · SINCE 1987" title={<>A ranch built on<br /><em>the right things.</em></>} detail="Three generations, one patch of Texas, and a whole lot of care." /><section className="about-layout section-wrap"><div className="about-photo"><img src={photo('photo-1500382017468-9049fed747ef')} alt="Open ranch country at golden hour" /><span className="image-tag">HOME, SWEET HOME</span></div><div className="about-copy"><p className="eyebrow">A PLACE TO PUT DOWN ROOTS</p><h2>It starts with<br /><em>the land.</em></h2><p>Oltoroi ranch kenya began with a simple idea: take care of the land, and it will take care of the herd. What started as a family’s small cattle operation has grown into a ranch shaped by the same steady hands and honest values.</p><p>Today, we still do things the neighborly way. Our cattle spend their days on open pasture, get thoughtful care, and are handled calmly from day one.</p><div className="value-row"><span>01</span><div><b>Room to roam</b><small>Healthy pastures and a natural pace.</small></div></div><div className="value-row"><span>02</span><div><b>Care you can see</b><small>Thoughtful handling, every day.</small></div></div><div className="value-row"><span>03</span><div><b>A handshake still matters</b><small>Good advice and honest answers.</small></div></div></div></section><div className="quote-band"><span>“</span><p>Good cattle. Good neighbors. That’s the whole thing.</p><small>— THE MILLER FAMILY</small></div></>
}
function Gallery() {
  const [cattle, setCattle] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    supabase.from('cattle').select('id, name, breed, price, image_url, age, weight, description').order('created_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (!active) return
        if (queryError) setError(queryError.message)
        else setCattle(data || [])
        setLoading(false)
      })
    return () => { active = false }
  }, [])
  return <><PageIntro label="THE HERD · AVAILABLE NOW" title={<>Good stock,<br /><em>looking for home.</em></>} detail="A few good ones from our pastures. Reach out for details, health records, or a visit." /><section className="listing section-wrap"><div className="listing-head"><span>{loading ? 'LOADING THE HERD…' : `${cattle.length} HEAD AVAILABLE`}</span><span>PASTURE RAISED · CENTRAL TEXAS</span></div>{loading ? <p className="listing-state">Loading cattle listings…</p> : error ? <p className="listing-state error-state">We couldn’t load the cattle listings. {error}</p> : cattle.length === 0 ? <p className="listing-state">No cattle are listed right now. Check back soon or <Link to="/contact">get in touch</Link>.</p> : <div className="cattle-grid">{cattle.map((cow, index) => <article className="cattle-card" key={cow.id}><div className="cattle-image">{cow.image_url ? <img src={cow.image_url} alt={`${cow.name}, ${cow.breed}`} /> : <div className="cattle-placeholder" aria-label="No image available">OLTOROI RANCH KENYA</div>}<span className="cow-number">{String(index + 1).padStart(2, '0')}</span><span className="status">AVAILABLE</span></div><div className="cattle-info"><div><h2>{cow.name}</h2><p>{cow.breed}</p></div><strong>{Number(cow.price).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}</strong></div>{(cow.age || cow.weight || cow.description) && <div className="cattle-details">{cow.age && <p>Age: {cow.age}</p>}{cow.weight && <p>Weight: {cow.weight} kg</p>}{cow.description && <p>{cow.description}</p>}</div>}<Link to="/contact" className="card-link">Ask about {cow.name} <span>↗</span></Link></article>)}</div>}<div className="listing-foot"><span>Good stock moves when it’s ready.</span><Link className="text-link" to="/contact">Ask us what’s coming next <span>→</span></Link></div></section></>
}

function Contact() {
  const [sent, setSent] = useState(false)
  function handleSubmit(event) { event.preventDefault(); setSent(true) }
  return <><PageIntro label="GET IN TOUCH" title={<>Let’s talk <em>cattle.</em></>} detail="Questions about the herd, want to plan a visit, or just saying hello? We’re all ears." /><section className="contact-layout section-wrap"><div className="contact-details"><p className="eyebrow">GOOD CONVERSATIONS START HERE</p><h2>We’d love to<br /><em>hear from you.</em></h2><p>Call, email, or drop us a note. We’re usually out with the herd, but we’ll get back to you as soon as we’re back in range.</p><a href="tel:+15125550187" className="contact-item"><span>PHONE</span><b>(512) 555-0187</b></a><a href="mailto:hello@redcreekranch.com" className="contact-item"><span>EMAIL</span><b>hello@redcreekranch.com</b></a><div className="contact-item"><span>COME ON BY</span><b>1847 County Road 12<br />Fredericksburg, TX 78624</b></div><div className="hours">MON–SAT <b>8 AM – 5 PM</b><br />SUNDAY <b>By appointment</b></div></div><form className="contact-form" onSubmit={handleSubmit}><p className="eyebrow">SEND US A NOTE</p><label>Your name<input name="name" placeholder="Name" required /></label><label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label><label>What’s on your mind?<select name="subject" defaultValue=""><option value="" disabled>Choose a topic</option><option>Available cattle</option><option>Plan a ranch visit</option><option>Something else</option></select></label><label>Your message<textarea name="message" rows="4" placeholder="Tell us a little more…" required /></label><button className="button button-dark" type="submit">Send your note <span>↗</span></button>{sent && <p className="success-message" role="status">Thanks for reaching out! We’ll be in touch soon.</p>}</form></section></>
}
function Admin({ session }) {
  const [form, setForm] = useState({ name: '', breed: '', price: '', image_url: '' })
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [description, setDescription] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function submitListing(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const { error } = await supabase.from('cattle').insert({ ...form, price: Number(form.price), age, weight: weight === '' ? null : Number(weight), description })
      if (error) setMessage(error.message)
      else { setMessage('Listing added successfully.'); setForm({ name: '', breed: '', price: '', image_url: '' }); setAge(''); setWeight(''); setDescription('') }
    } catch (error) {
      setMessage(error?.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }
  async function signOut() { await supabase.auth.signOut() }
  return <><PageIntro label="RANCH OWNER · ADMIN" title={<>Manage the <em>herd.</em></>} detail={`Signed in as ${session.user.email}`} /><section className="auth-wrap admin-wrap"><form className="contact-form" onSubmit={submitListing}><p className="eyebrow">ADD A CATTLE LISTING</p><label>Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label><label>Breed<input required value={form.breed} onChange={e => setForm({ ...form, breed: e.target.value })} /></label><label>Price (USD)<input type="number" min="0" step="0.01" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></label><label>Image URL<input type="url" placeholder="https://…" value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} /></label><label>Age<select value={age} onChange={e => setAge(e.target.value)}><option value="">Select age</option><option>Under 1 year</option><option>1-2 years</option><option>3-5 years</option><option>6+ years</option></select></label><label>Weight (kg)<input type="number" min="0" value={weight} onChange={e => setWeight(e.target.value)} /></label><label>Description<textarea rows="4" value={description} onChange={e => setDescription(e.target.value)} /></label><button className="button button-dark" disabled={busy}>{busy ? 'Saving…' : 'Add listing'} <span>↗</span></button>{message && <p className="form-message" role="status">{message}</p>}<button type="button" className="signout-button" onClick={signOut}>Log out</button></form></section></>
}
function ProtectedAdmin() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false) })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, currentSession) => setSession(currentSession))
    return () => listener.subscription.unsubscribe()
  }, [])
  if (loading) return <PageIntro label="RANCH OWNER" title={<>Loading…</>} />
  return session ? <Admin session={session} /> : <Navigate to="/login" replace />
}
function NotFound() { return <PageIntro label="LOST ON THE TRAIL?" title={<>Let’s get you<br /><em>back home.</em></>} detail="That page isn’t here, but there’s plenty to see back at the ranch." /> }
function App() {
  const [session, setSession] = useState(null)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, currentSession) => setSession(currentSession))
    return () => listener.subscription.unsubscribe()
  }, [])
  return <div className="site-shell"><Header session={session} /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /><Route path="/login" element={<Login />} /><Route path="/admin" element={<ProtectedAdmin />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></div>
}
export default App
