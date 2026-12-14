import { Link } from 'react-router-dom'

function BookCard({ title, author, genre, availability, url }) {
  const isAvailable = availability.toLowerCase() === 'available'

  return (
    <div className="book-card">
      <h3 className="book-title">{title}</h3>
      <p className="book-meta">
        <strong>Author:</strong> {author}
      </p>
      <p className="book-meta">
        <strong>Genre:</strong> {genre}
      </p>
      <p className="book-meta">
        <strong>Availability:</strong>{' '}
        <span className={isAvailable ? 'status-available' : 'status-loan'}>
          {availability}
        </span>
      </p>
      <Link className="view-book-link" to={url}>
        View book
      </Link>
    </div>
  )
}

export default BookCard
