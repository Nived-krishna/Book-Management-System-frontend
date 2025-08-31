import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

// Get all books (Spring Page<Book>)
export async function getBooks(page = 0, size = 10) {
  const res = await axios.get(`${API_BASE}/api/books`, { params: { page, size } });
  return {
    books: res.data.content || [], // ✅ ensure `books` array is here
    totalPages: res.data.totalPages,
    totalElements: res.data.totalElements,
    page: res.data.number,
    size: res.data.size,
  };
}

// Get one book by UID
export async function getBook(uid) {
  const res = await axios.get(`${API_BASE}/api/books/${uid}`);
  return res.data;
}

// 🔧 Update a book by UID (PUT /api/books/{uid})
export async function updateBook(uid, book) {
  const payload = {
    title: book.title,
    author: book.author,
    publicationDate: book.publicationDate, // "yyyy-MM-dd"
    isbn: book.isbn,
    genre: book.genre,
    rating: Number(book.rating),
    description: book.description || "",
  };
  const res = await axios.put(`${API_BASE}/api/books/${uid}`, payload);
  return res.data;
}

// Delete a book
export async function deleteBook(uid) {
  const res = await axios.delete(`${API_BASE}/api/books/${uid}`);
  return res.data;
}

// Create a new book
export async function createBook(book) {
  const payload = {
    title: book.title,
    author: book.author,
    publicationDate: book.publicationDate,
    isbn: book.isbn,
    genre: book.genre,
    rating: Number(book.rating),
    description: book.description || "",
  };
  const res = await axios.post(`${API_BASE}/api/books`, payload);
  return res.data; // ✅ backend returns saved book with UID
}

// ✅ Google Books API fetch by ISBN
export async function fetchBookExtras(isbn) {
  if (!isbn) return null;
  try {
    const googleRes = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`
    );
    const item = googleRes.data.items?.[0];
    if (!item) return null;

    return {
      description: item.volumeInfo.description || null,
      pageCount: item.volumeInfo.pageCount || null,
      publisher: item.volumeInfo.publisher || null,
      publishedDate: item.volumeInfo.publishedDate || null,
      thumbnail: item.volumeInfo.imageLinks?.thumbnail || null,
      categories: item.volumeInfo.categories || [],
    };
  } catch (err) {
    console.error("Google Books fetch failed", err);
    return null;
  }
}
