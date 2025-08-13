import { useState, useEffect } from 'react'

export default function ReviewForm({ initial, onSubmit, onCancel }) {
  const [name, setName] = useState(initial?.name || '')
  const [rating, setRating] = useState(initial?.rating || 5)
  const [comment, setComment] = useState(initial?.comment || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setName(initial?.name || '')
    setRating(initial?.rating || 5)
    setComment(initial?.comment || '')
  }, [initial])

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true); setError(null)
    try {
      await onSubmit({ name, rating: Number(rating), comment })
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h4>{initial ? 'Edit your review' : 'Add a review'}</h4>
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <label>Name<input value={name} onChange={e=>setName(e.target.value)} required /></label>
      <label>Rating
        <select value={rating} onChange={e=>setRating(e.target.value)}>
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
      <label>Comment<textarea rows={4} value={comment} onChange={e=>setComment(e.target.value)} /></label>
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
