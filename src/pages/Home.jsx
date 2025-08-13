import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchBooks } from '../api'

export default function Home() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchBooks()
      .then(setBooks)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading…</p>
  if (error) return <p style={{color:'crimson'}}>Error: {error}</p>

  return (
    <div>
      <h2>All Books</h2>
      <div className="grid">
        {books.map(b => (
          <div className="card" key={b.id}>
            <h3>{b.title}</h3>
            <p className="small">by {b.author}</p>
            <p className="small">Average rating: {b.avgRating ?? 'No reviews'}</p>
            <Link to={`/book/${b.id}`}><button>View details</button></Link>
          </div>
        ))}
      </div>
    </div>
  )
}
