'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [form, setForm]   = useState({ email:'', password:'', displayName:'' })
  const [error, setError] = useState('')

  async function handleSignup() {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (!res.ok) setError(data.error)
    else router.push('/login')
  }

  return (
    <div style={{ maxWidth: 400, margin: '80px auto', padding: 24 }}>
      <h1>Sign up</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="Display name" value={form.displayName}
        onChange={e => setForm(f => ({...f, displayName: e.target.value}))}
        style={{ display:'block', width:'100%', marginBottom:8 }} />
      <input placeholder="Email" value={form.email}
        onChange={e => setForm(f => ({...f, email: e.target.value}))}
        style={{ display:'block', width:'100%', marginBottom:8 }} />
      <input placeholder="Password" type="password" value={form.password}
        onChange={e => setForm(f => ({...f, password: e.target.value}))}
        style={{ display:'block', width:'100%', marginBottom:8 }} />
      <button onClick={handleSignup}>Create account</button>
      <p>Have an account? <a href="/login">Sign in</a></p>
          </div>
  )
}