import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchBook, addReview, updateReview, deleteReview } from '../api'
import ReviewForm from '../components/ReviewForm'

export default function Book() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)

  async function load() {
    setLoading(true)
    try {
      const data = await fetchBook(id)
      setBook(data)
      setError(null)
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [id])

  if (loading) return <p>Loading…</p>
  if (error) return <p style={{color:'crimson'}}>Error: {error}</p>
  if (!book) return <p>Not found</p>

  const reviews = book.reviews || []

  async function handleAdd(input) {
    await addReview(book.id, input)
    await load()
  }

  async function handleUpdate(input) {
    await updateReview(book.id, editing.reviewId, input)
    setEditing(null)
    await load()
  }

  async function handleDelete(reviewId) {
    if (!confirm('Delete this review?')) return
    await deleteReview(book.id, reviewId)
    await load()
  }

  return (
    <div>
      <Link to="/"><button>← Back</button></Link>
      <div className="card">
        <h2>{book.title}</h2>
        <p className="small">by {book.author}</p>
        <p className="small">Average rating: {book.avgRating ?? 'No reviews'}</p>
      </div>

      {editing
        ? <ReviewForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
        : <ReviewForm onSubmit={handleAdd} />}

      <h3>Reviews</h3>
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map(r => (
        <div key={r.reviewId} className="card">
          <div className="row">
            <strong>{r.name}</strong>
            <span>⭐ {r.rating}</span>
            <span className="small">{new Date(r.createdAt).toLocaleString()}</span>
          </div>
          {r.comment && <p>{r.comment}</p>}
          <div className="row">
            <button onClick={() => setEditing(r)}>Edit</button>
            <button onClick={() => handleDelete(r.reviewId)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
