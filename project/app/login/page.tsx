'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')

  async function handleLogin() {
    const res = await signIn('credentials', {
      email, password, redirect: false,
    })
    if (res?.error) setError('Invalid email or password')
    else router.push('/channels')
  }

  return (
    <div style={{ maxWidth: 400, margin: '80px auto', padding: 24 }}>
      <h1>Sign in</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="Email"    value={email}
        onChange={e => setEmail(e.target.value)}    style={{ display:'block', width:'100%', marginBottom:8 }} />
      <input placeholder="Password" value={password} type="password"
        onChange={e => setPassword(e.target.value)} style={{ display:'block', width:'100%', marginBottom:8 }} />
      <button onClick={handleLogin}>Sign in</button>
      <p>No account? <a href="/signup">Sign up</a></p>
    </div>
  )
}