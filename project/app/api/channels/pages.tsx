'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function ChannelsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [channels, setChannels] = useState([])
  const [name, setName]         = useState('')
  const [desc, setDesc]         = useState('')
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetch('/api/channels')
      .then(r => r.json())
      .then(data => { setChannels(data); setLoading(false) })
  }, [])

  async function createChannel() {
    if (!name.trim()) return
    const res = await fetch('/api/channels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description: desc }),
    })
    if (res.ok) {
      const c = await res.json()
      setChannels(prev => [...prev, c])
      setName(''); setDesc('')
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 24 }}>
      <h1>Channels</h1>

      {channels.length === 0 && <p>No channels yet. Create one below.</p>}
      {channels.map((c: any) => (
        <div key={c.id} onClick={() => router.push(`/channels/${c.id}`)}
          style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8,
                   marginBottom: 8, cursor: 'pointer' }}>
          <strong>#{c.name}</strong>
          {c.description && <p style={{ margin: '4px 0 0', color: '#666' }}>{c.description}</p>}
        </div>
      ))}

      {session ? (
        <div style={{ marginTop: 24 }}>
          <h2>Create channel</h2>
          <input placeholder="Channel name" value={name}
            onChange={e => setName(e.target.value)}
            style={{ display:'block', width:'100%', marginBottom:8 }} />
          <input placeholder="Description (optional)" value={desc}
            onChange={e => setDesc(e.target.value)}
            style={{ display:'block', width:'100%', marginBottom:8 }} />
          <button onClick={createChannel}>Create</button>
        </div>
      ) : (
        <p><a href="/login">Sign in</a> to create a channel.</p>
          )}
    </div>
  )
}