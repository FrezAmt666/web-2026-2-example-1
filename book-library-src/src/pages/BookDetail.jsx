import { Link, useParams } from 'react-router-dom'

function BookDetail() {
  const { id } = useParams()

  return (
    <div className="book-detail-banner">
      <p className="book-id-text">
        <strong>Book ID: {id}</strong>
      </p>
      <Link className="back-link" to="/books">
        Close
      </Link>
    </div>
  )
}

export default BookDetail
