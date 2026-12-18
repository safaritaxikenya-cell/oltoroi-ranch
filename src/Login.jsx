import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from './supabaseClient'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const result = mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })
      if (result.error) {
        setMessage(result.error.message)
      } else if (mode === 'signup' && !result.data.session) {
        setMessage('Account created. Check your email to confirm your account, then log in.')
      } else {
        navigate('/admin', { replace: true })
      }
    } catch (error) {
      setMessage(error?.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return <><div className="page-intro"><p className="eyebrow">RANCH OWNER</p><h1>{mode === 'login' ? <>Welcome <em>back.</em></> : <>Create your <em>account.</em></>}</h1><p>Sign in to manage cattle listings.</p></div><section className="auth-wrap"><form className="contact-form" onSubmit={handleSubmit}><p className="eyebrow">{mode === 'login' ? 'OWNER LOGIN' : 'OWNER SIGN UP'}</p><label>Email address<input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required /></label><label>Password<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength="6" value={password} onChange={event => setPassword(event.target.value)} required /></label><button className="button button-dark" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'} <span>↗</span></button>{message && <p className="form-message" role="status">{message}</p>}<p className="auth-switch">{mode === 'login' ? 'Need an account?' : 'Already registered?'} <button type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage('') }}>{mode === 'login' ? 'Sign up' : 'Log in'}</button></p><Link className="text-link" to="/">Back to the ranch <span>→</span></Link></form></section></>
}
