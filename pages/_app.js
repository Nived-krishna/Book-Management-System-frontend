// pages/_app.js
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap styles
import { useEffect } from "react";
import Navbar from "../components/Navbar"; // ✅ Our custom Navbar

function MyApp({ Component, pageProps }) {
  // Enable Bootstrap JS on client side
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <Navbar />
      <main className="container-fluid p-0">
        <Component {...pageProps} />
      </main>
    </>
  );
}

export default MyApp;
