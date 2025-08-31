// components/BookDetailsTab.js
export default function BookDetailsTab({ book }) {
    if (!book) {
      return <p className="text-muted">No book selected.</p>;
    }
  
    return (
      <div className="card shadow-sm mt-3">
        <div className="card-header bg-dark text-white">
          Book Details
        </div>
        <div className="card-body">
          <h5 className="card-title">{book.title}</h5>
          <h6 className="card-subtitle mb-2 text-muted">{book.author}</h6>
          <p className="card-text">{book.description}</p>
          <small className="text-muted">UID: {book.uid}</small>
        </div>
      </div>
    );
  }
  