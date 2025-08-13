import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Book from './pages/Book.jsx'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <header className="container">
        <h1>📚 Book List</h1>
        <nav><Link to="/">Home</Link></nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:id" element={<Book />} />
        </Routes>
      </main>
      <footer className="container small">Built with React + Express</footer>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
