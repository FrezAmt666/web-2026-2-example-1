import { Link, Outlet, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'

function Books() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <div className="books-page">
      <div className="books-header">
        <div>
          <h1>Book Catalog</h1>
          <nav className="genre-nav" aria-label="Genre navigation">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/books">
              All Books
            </Link>
            <Link className="nav-link" to="/books?genre=fiction">
              Fiction
            </Link>
            <Link className="nav-link" to="/books?genre=science">
              Science
            </Link>
          </nav>
        </div>
      </div>

      {/* Nested /books/:id route renders here */}
      <Outlet />

      {/* Display selected genre above the four book cards */}
      {genre && (
        <p className="selected-genre">
          Selected genre: <strong>{genre}</strong>
        </p>
      )}

      <div className="book-grid">
        <BookCard
          title="The Secret Garden"
          author="Frances Hodgson Burnett"
          genre="Fiction"
          availability="Available"
          url="/books/BK01"
        />
        <BookCard
          title="A Brief History of Time"
          author="Stephen Hawking"
          genre="Science"
          availability="On loan"
          url="/books/BK02"
        />
        <BookCard
          title="The Time Machine"
          author="H. G. Wells"
          genre="Fiction"
          availability="Available"
          url="/books/BK03"
        />
        <BookCard
          title="Cosmos"
          author="Carl Sagan"
          genre="Science"
          availability="Available"
          url="/books/BK04"
        />
      </div>
    </div>
  )
}

export default Books
