import { FormEvent, useEffect, useState } from 'react'
import { api, Note } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function Notes() {
  const { token } = useAuth()
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [savingId, setSavingId] = useState<number | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    if (!token) return
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    ;(async () => {
      try {
        const { data } = await api.get<Note[]>('/notes/')
        setNotes(data)
      } catch (err: any) {
        setError(err?.response?.data?.detail ?? 'Failed to load notes')
      } finally {
        setLoading(false)
      }
    })()
  }, [token])

  async function createNote(e: FormEvent) {
    e.preventDefault()
    try {
      setCreating(true)
      const { data } = await api.post<Note>('/notes/', { title, content })
      setNotes([data, ...notes])
      setTitle('')
      setContent('')
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? 'Create failed')
    } finally {
      setCreating(false)
    }
  }

  async function updateNote(id: number, patch: Partial<Pick<Note, 'title' | 'content'>>) {
    try {
      setSavingId(id)
      const { data } = await api.patch<Note>(`/notes/${id}`, patch)
      setNotes(notes => notes.map(n => n.id === id ? data : n))
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? 'Update failed')
    } finally {
      setSavingId(null)
    }
  }

  async function deleteNote(id: number) {
    try {
      setDeletingId(id)
      await api.delete(`/notes/${id}`)
      setNotes(notes => notes.filter(n => n.id !== id))
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? 'Delete failed')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div className="card" style={{ borderColor: '#ef4444', color: '#ef4444' }}>{error}</div>

  return (
    <div className="stack">
      <form onSubmit={createNote} className="card stack">
        <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} disabled={creating} />
        <textarea className="input" placeholder="Content" value={content} onChange={e => setContent(e.target.value)} rows={4} disabled={creating} />
        <button className="btn" type="submit" disabled={creating}>{creating ? (<span className="row" style={{alignItems:'center'}}><span className="spinner"></span><span>Adding...</span></span>) : 'Add Note'}</button>
      </form>
      <div className="list">
        {notes.map(n => (
          <NoteCard key={n.id} note={n} onUpdate={updateNote} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  )
}

function NoteCard({ note, onUpdate, onDelete }: { note: Note, onUpdate: (id: number, patch: Partial<Pick<Note, 'title' | 'content'>>) => void, onDelete: (id: number) => void }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  return (
    <div className="card stack">
      {editing ? (
        <>
          <input className="input" value={title} onChange={e => setTitle(e.target.value)} disabled={saving} />
          <textarea className="input" value={content} onChange={e => setContent(e.target.value)} rows={4} disabled={saving} />
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button className="btn secondary" onClick={() => { if (saving) return; setEditing(false); setTitle(note.title); setContent(note.content) }} disabled={saving}>Cancel</button>
            <button className="btn" onClick={async () => { if (saving) return; setSaving(true); await onUpdate(note.id, { title, content }); setSaving(false); setEditing(false) }} disabled={saving}>
              {saving ? (<span className="row" style={{alignItems:'center'}}><span className="spinner"></span><span>Saving...</span></span>) : 'Save'}
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 style={{ margin: 0 }}>{note.title}</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{note.content}</p>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <small>Updated {new Date(note.updated_at).toLocaleString()}</small>
            <div className="row">
              <button className="btn secondary" onClick={() => setEditing(true)} disabled={deleting}>Edit</button>
              <button className="btn" onClick={async () => { if (deleting) return; setDeleting(true); await onDelete(note.id); setDeleting(false) }} disabled={deleting}>
                {deleting ? (<span className="row" style={{alignItems:'center'}}><span className="spinner"></span><span>Deleting...</span></span>) : 'Delete'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}


