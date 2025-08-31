// components/Navbar.js
import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();
  const { pathname } = router;

  // Active route check
  const isActive = (route) => pathname === route;

  // Decide what to show
  const showAddBook = pathname !== "/" || pathname.startsWith("/books/");
  const showBookList = pathname !== "/books" || pathname.startsWith("/books/");

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm sticky-top"
      style={{ backgroundColor: "#c1f7d0" }}
    >
      <div className="container">
        {/* Brand */}
        <Link
          href="/"
          className="navbar-brand fw-bold fs-4 d-flex align-items-center text-dark"
        >
          <span className="me-2">📚</span> <span >Book Manager</span>
        </Link>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav buttons */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto d-flex gap-2">
            {showAddBook && (
              <li className="nav-item">
                <Link
                  href="/"
                  className={`btn ${
                    isActive("/") ? "btn-success" : "btn-outline-success"
                  } fw-semibold px-3`}
                >
                  ➕ Add Book
                </Link>
              </li>
            )}

            {showBookList && (
              <li className="nav-item">
                <Link
                  href="/books"
                  className={`btn ${
                    isActive("/books") ? "btn-success" : "btn-outline-success"
                  } fw-semibold px-3`}
                >
                  📖 Book List
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .btn-outline-success:hover {
          background-color: #198754;
          color: white !important;
          border-color: #198754;
        }
      `}</style>
    </nav>
  );
}
