// components/BookForm.js
import { useEffect, useState } from "react";

const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Mystery",
  "Fantasy",
  "Romance",
  "Sci-Fi",
  "Others",
];

function toYMD(value) {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10); // "yyyy-MM-dd..."
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

export default function BookForm({ onSubmit, initialData = null, onCancel }) {
  const [uid, setUid] = useState(initialData?.uid || ""); // not sent to backend
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [publicationDate, setPublicationDate] = useState(
    toYMD(initialData?.publicationDate) || ""
  );
  const [isbn, setIsbn] = useState(initialData?.isbn || "");
  const [genre, setGenre] = useState(initialData?.genre || "");
  const [rating, setRating] = useState(initialData?.rating ?? "");
  const [description, setDescription] = useState(initialData?.description || "");

  useEffect(() => {
    if (initialData) {
      setUid(initialData.uid || "");
      setTitle(initialData.title || "");
      setAuthor(initialData.author || "");
      setPublicationDate(toYMD(initialData.publicationDate) || "");
      setIsbn(initialData.isbn || "");
      setGenre(initialData.genre || "");
      setRating(initialData.rating ?? "");
      setDescription(initialData.description || "");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend validations aligned with backend
    if (!/^\d{13}$/.test(isbn)) {
      alert("ISBN must be exactly 13 digits.");
      return;
    }
    const ratingNum = Number(rating);
    if (Number.isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      alert("Rating must be a number between 1 and 5.");
      return;
    }
    if (!genre) {
      alert("Please select a genre.");
      return;
    }

    const payload = {
      uid, // useful for edit mode state, not required by backend
      title,
      author,
      publicationDate, // "yyyy-MM-dd"
      isbn,
      genre,
      rating: ratingNum,
      description,
    };

    // ✅ Safe call (won’t crash if onSubmit is not passed)
    if (typeof onSubmit === "function") {
      onSubmit(payload);
    } else {
      console.log("📘 BookForm submitted (no onSubmit handler):", payload);
    }

    // If adding (not editing), clear form
    if (!initialData) {
      setUid("");
      setTitle("");
      setAuthor("");
      setPublicationDate("");
      setIsbn("");
      setGenre("");
      setRating("");
      setDescription("");
    }
  };

  const isEdit = Boolean(initialData);

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <h5 className="mb-3">{isEdit ? "✏️ Edit Book" : "➕ Add Book"}</h5>

      {isEdit && (
        <div className="mb-3">
          <label className="form-label">UID</label>
          <input className="form-control" value={uid} disabled readOnly />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Author</label>
        <input
          className="form-control"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          maxLength={50}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Publication Date</label>
        <input
          type="date"
          className="form-control"
          value={publicationDate}
          onChange={(e) => setPublicationDate(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">ISBN (13 digits)</label>
        <input
          className="form-control"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          pattern="\d{13}"
          maxLength={13}
          minLength={13}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Genre</label>
        <select
          className="form-select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        >
          <option value="">-- Select Genre --</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Rating (1–5)</label>
        <input
          type="number"
          className="form-control"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          min={1}
          max={5}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          className="form-control"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {isEdit ? "Update Book" : "Add Book"}
        </button>
        {isEdit && onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
