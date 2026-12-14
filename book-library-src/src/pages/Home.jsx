import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="welcome-page">
      <h1>Welcome to the Book Library</h1>
      <p>
        Explore our collection of Fiction and Science books, check their
        availability, and view book details.
      </p>
      <Link className="primary-btn" to="/books">
        Browse Book Catalog
      </Link>
    </div>
  )
}

export default Home
