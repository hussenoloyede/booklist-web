const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function fetchBooks() {
  const res = await fetch(`${API_URL}/books`);
  if (!res.ok) throw new Error('Failed to load books');
  return res.json();
}

export async function fetchBook(id) {
  const res = await fetch(`${API_URL}/books/${id}`);
  if (!res.ok) throw new Error('Failed to load book');
  return res.json();
}

export async function addReview(id, data) {
  const res = await fetch(`${API_URL}/books/${id}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to add review');
  return res.json();
}

export async function updateReview(id, reviewId, data) {
  const res = await fetch(`${API_URL}/books/${id}/reviews/${reviewId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to update review');
  return res.json();
}

export async function deleteReview(id, reviewId) {
  const res = await fetch(`${API_URL}/books/${id}/reviews/${reviewId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete review');
}
