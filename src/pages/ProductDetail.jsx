import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [isDark, setIsDark] = useState(false);

  const { addToCart, addToWishlist } = useContext(CartContext);

  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <p className="text-center mt-10 text-lg">
        Loading...
      </p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div
        className={`
          flex flex-col md:flex-row gap-6 p-6 rounded-xl shadow-md
          ${isDark ? "bg-gray-700 text-white" : "bg-white text-black"}
        `}
      >

        <div
          className={`
            flex-1 flex justify-center items-center rounded
            ${isDark ? "bg-gray-600" : "bg-gray-100"}
          `}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-80 object-contain"
          />
        </div>

      
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              {product.title}
            </h1>

            <p
              className={`mb-4 ${
                isDark ? "text-gray-200" : "text-gray-600"
              }`}
            >
              {product.description}
            </p>

            <p className="text-xl font-semibold mb-2">
              ₹ {product.price}
            </p>

            <p
              className={`text-sm mb-4 ${
                isDark ? "text-gray-300" : "text-gray-500"
              }`}
            >
              Brand: {product.brand}
            </p>
          </div>

        
          <div className="flex gap-4">
            <button
              onClick={() => {
                addToCart(product);
                setMessage("Added to Cart");
              }}
              className="flex-1 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                addToWishlist(product);
                setMessage("Added to Wishlist");
              }}
              className="flex-1 py-2 rounded bg-green-600 text-white hover:bg-green-500"
            >
              Wishlist
            </button>
          </div>

          {message && (
            <p className="mt-3 text-green-500 font-medium">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;