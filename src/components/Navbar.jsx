import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const location = useLocation();
  const [dark, setDark] = useState(false);

  const toggleDark = () => setDark((d) => !d);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const linkClass = (path) =>
    `text-lg transition ${
      location.pathname === path
        ? "text-white font-semibold border-b-2 border-blue-300"
        : "text-white/90 hover:text-white"
    }`;

  return (
    <nav className="bg-blue-900 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-white text-2xl font-bold">Shop Now</h1>

        <div className="flex items-center gap-8">
         
          <Link to="/" className={`${linkClass("/")} !text-white`}>
            Home
          </Link>
          <Link to="/cart" className={`${linkClass("/cart")} !text-white`}>
            Cart
          </Link>
          <Link to="/wishlist" className={`${linkClass("/wishlist")} !text-white`}>
            Wishlist
          </Link>
          <Link to="/login" className={`${linkClass("/login")} !text-white`}>
            Login
          </Link>

          <button
            onClick={toggleDark}
            className="ml-4 px-3 py-1 rounded bg-blue-700 text-white hover:bg-blue-600"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;