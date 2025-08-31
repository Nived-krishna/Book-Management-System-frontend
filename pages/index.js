import { useState, useEffect, useRef } from "react";
import BookForm from "../components/BookForm";
import { getBooks, createBook } from "../lib/api"; // ✅ include createBook

export default function Home() {
  const [books, setBooks] = useState([]); // ✅ always start with array
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ Fetch books from backend
  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await getBooks();
        console.log("Fetched data:", data);
        setBooks(data.books || []); // ✅ fix: use `books` property
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]);
      }
    }
    fetchBooks();
  }, []);

  return (
    <>
      {/* Hero / About Section */}
      <section
        className="d-flex align-items-center text-dark"
        style={{
          minHeight: "100vh",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div className="container">
          <div className="row gx-4 align-items-center justify-content-between">
            <div className="col-md-6">
              <div>
                <span className="text-muted">Welcome to</span>
                <h1 className="display-4 fw-bold">📚 Book Management System</h1>
                <p className="lead mt-3">
                  Manage your personal or organizational library with ease. Our
                  system lets you add, update, and organize books by title,
                  author, genre, and more — ensuring your collection is always
                  structured and accessible.
                </p>
                <button
                  onClick={scrollToForm}
                  className="btn btn-success btn-lg mt-3"
                >
                  ➕ Add Books
                </button>
              </div>
            </div>
            <div className="col-md-5">
              <img
                className="img-fluid rounded-3 shadow"
                src="/library.jpg"
                alt="Library with books"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Book Form Section */}
      <section ref={formRef} className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold mb-4">Add a New Book</h2>
          <BookForm
            onSubmit={async (book) => {
              try {
                const saved = await createBook(book); // ✅ save to backend
                setBooks((prev) => [...prev, saved]); // ✅ add returned book
              } catch (err) {
                console.error("Error creating book:", err);
                alert("Failed to add book.");
              }
            }}
          />
        </div>
      </section>

      {/* Book List Section */}
      <section className="py-5">
        
      </section>
    </>
  );
}
