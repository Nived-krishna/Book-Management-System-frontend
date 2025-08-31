// pages/books/[uid].js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { getBook } from "../../lib/api";

export default function BookDetails() {
  const router = useRouter();
  const { uid } = router.query;

  const [book, setBook] = useState(null);
  const [coverUrl, setCoverUrl] = useState(null);
  const [googleDescription, setGoogleDescription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    async function loadBook() {
      try {
        const data = await getBook(uid);
        setBook(data);

        // Fetch cover and description from Google Books using ISBN
        if (data.isbn) {
          const res = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=isbn:${data.isbn}`
          );
          const json = await res.json();

          if (json.items && json.items.length > 0) {
            const volumeInfo = json.items[0].volumeInfo;

            // Cover image
            const imageLinks = volumeInfo.imageLinks;
            setCoverUrl(
              imageLinks?.medium ||
                imageLinks?.large ||
                imageLinks?.thumbnail ||
                null
            );

            // Google description
            setGoogleDescription(volumeInfo.description || null);
          }
        }
      } catch (err) {
        console.error("Failed to fetch book details", err);
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [uid]);

  if (loading) return <p className="m-4">Loading book details...</p>;
  if (!book) return <p className="m-4">Book not found.</p>;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">{book.title}</h1>

      <div className="row">
        {/* Left side: Cover image */}
        {coverUrl && (
          <div className="col-md-4 mb-3 d-flex justify-content-center">
            <img
              src={coverUrl}
              alt={`${book.title} cover`}
              className="rounded shadow"
              style={{
                maxWidth: "100%",
                width: "300px",
                height: "450px",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        {/* Right side: Book details */}
        <div className={coverUrl ? "col-md-8" : "col-md-12"}>
          <ul className="list-group mb-3">
            <li className="list-group-item">
              <strong>Author:</strong> {book.author}
            </li>
            <li className="list-group-item">
              <strong>Publication Date:</strong> {book.publicationDate}
            </li>
            <li className="list-group-item">
              <strong>ISBN:</strong> {book.isbn}
            </li>
            <li className="list-group-item">
              <strong>Genre:</strong> {book.genre}
            </li>
            <li className="list-group-item">
              <strong>Rating:</strong> {book.rating}
            </li>
          </ul>

          {/* Description */}
          <div className="card">
            <div className="card-body">
              <h5>Description</h5>
              <p>{googleDescription || book.description || "No description available."}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
