// pages/books/index.js
import Link from "next/link";
import { useState, useEffect } from "react";
import BookTable from "../../components/BookTable";
import Pagination from "../../components/Pagination";
import BookForm from "../../components/BookForm";
import { getBooks, updateBook, deleteBook } from "../../lib/api";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    getBooks(currentPage - 1, 10)
      .then((data) => {
        setBooks(data.books || []);
        setTotalPages(data.totalPages || 1);
      })
      .catch((err) => console.error("Error fetching books:", err));
  }, [currentPage]);

  const handleDelete = (uid) => {
    deleteBook(uid)
      .then(() => setBooks((prev) => prev.filter((b) => b.uid !== uid)))
      .catch((err) => console.error("Error deleting book:", err));
  };

  const handleUpdate = (book) => {
    updateBook(book.uid, book)
      .then((updated) => {
        setBooks((prev) => prev.map((b) => (b.uid === updated.uid ? updated : b)));
        setEditingBook(null);
      })
      .catch((err) => {
        console.error("Error updating book:", err);
        alert("Update failed. Please check required fields.");
      });
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">📚 Book List</h1>

      {editingBook && (
        <BookForm
          onSubmit={handleUpdate}
          initialData={editingBook}
          onCancel={() => setEditingBook(null)}
        />
      )}

      <BookTable books={books} onEdit={setEditingBook} onDelete={handleDelete} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* 🔘 Button to go to Book Form page */}
      <div className="mt-4">
        <Link href="/" passHref>
          <button className="btn btn-success">➕ Add New Book</button>
        </Link>
      </div>
    </div>
  );
}
