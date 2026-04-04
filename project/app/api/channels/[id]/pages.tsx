'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'

export default function ChannelPage() {
  const { id } = useParams()
  const { data: session } = useSession()
  const router = useRouter()
  const [posts, setPosts]   = useState([])
  const [title, setTitle]   = useState('')
  const [body, setBody]     = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/posts?channelId=${id}`)
      .then(r => r.json())
      .then(data => { setPosts(data); setLoading(false) })
  }, [id])

  async function createPost() {
    if (!title.trim() || !body.trim()) return
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, channelId: id }),
    })
    if (res.ok) {
        const p = await res.json()
        setPosts(prev => [...prev, p])
        setTitle(''); setBody('')
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 24 }}>
      <button onClick={() => router.push('/channels')}>← Back</button>
      <h1>Posts</h1>

      {posts.length === 0 && <p>No posts yet. Be the first!</p>}
      {posts.map((p: any) => (
        <div key={p.id} onClick={() => router.push(`/posts/${p.id}`)}
          style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8,
                   marginBottom: 8, cursor: 'pointer' }}>
          <strong>{p.title}</strong>
          <p style={{ margin: '4px 0', color: '#666' }}>{p.body.slice(0,120)}...</p>
          <small>by {p.authorName}</small>
        </div>
      ))}

      {session ? (
        <div style={{ marginTop: 24 }}>
          <h2>New post</h2>
          <input placeholder="Title" value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ display:'block', width:'100%', marginBottom:8 }} />
          <textarea placeholder="Body" value={body}
            onChange={e => setBody(e.target.value)}
            style={{ display:'block', width:'100%', marginBottom:8, height:100 }} />
          <button onClick={createPost}>Post</button>
        </div>
      ) : (
        <p><a href="/login">Sign in</a> to post.</p>
      )}
    </div>
  )
}