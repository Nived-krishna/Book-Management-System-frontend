// components/BookTable.js
import { useState } from "react";
import Link from "next/link";

export default function BookTable({ books, onDelete, onEdit }) {
  const [sortConfig, setSortConfig] = useState({ key: "uid", direction: "asc" });

  if (!books || books.length === 0) {
    return <p>No books found.</p>;
  }

  // Sorting logic
  const sortedBooks = [...books].sort((a, b) => {
    const { key, direction } = sortConfig;
    if (!a[key]) return 1;
    if (!b[key]) return -1;
    if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
    if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
    return 0;
  });

  // Change sort on header click
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Helper to show arrow indicator
  const renderSortArrow = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? " ▲" : " ▼";
  };

  return (
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          <th onClick={() => handleSort("uid")} style={{ cursor: "pointer" }}>
            UID {renderSortArrow("uid")}
          </th>
          <th onClick={() => handleSort("title")} style={{ cursor: "pointer" }}>
            Title {renderSortArrow("title")}
          </th>
          <th onClick={() => handleSort("author")} style={{ cursor: "pointer" }}>
            Author {renderSortArrow("author")}
          </th>
          <th onClick={() => handleSort("publicationDate")} style={{ cursor: "pointer" }}>
            Publication Date {renderSortArrow("publicationDate")}
          </th>
          <th onClick={() => handleSort("isbn")} style={{ cursor: "pointer" }}>
            ISBN {renderSortArrow("isbn")}
          </th>
          <th onClick={() => handleSort("genre")} style={{ cursor: "pointer" }}>
            Genre {renderSortArrow("genre")}
          </th>
          <th onClick={() => handleSort("rating")} style={{ cursor: "pointer" }}>
            Rating {renderSortArrow("rating")}
          </th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {sortedBooks.map((book) => (
          <tr key={book.uid}>
            <td>{book.uid}</td>
            <td>
              <Link
                href={`/books/${book.uid}`}
                style={{ color: "#0d6efd", cursor: "pointer", textDecoration: "underline" }}
              >
                {book.title}
              </Link>
            </td>
            <td>{book.author}</td>
            <td>{book.publicationDate}</td>
            <td>{book.isbn}</td>
            <td>{book.genre}</td>
            <td>{book.rating}</td>
            <td style={{ maxWidth: "200px", whiteSpace: "normal" }}>
              {book.description?.length > 120
                ? book.description.slice(0, 120) + "..."
                : book.description}
            </td>
            <td>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => onEdit(book)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(book.uid)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
