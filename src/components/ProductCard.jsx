import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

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

  return (
    <div
      className={`
        rounded-xl p-4 shadow-md hover:shadow-lg transition
        ${isDark ? "bg-gray-700 text-white" : "bg-white text-black"}
      `}
    >
      <div
        className={`
          h-44 flex items-center justify-center mb-3 rounded
          ${isDark ? "bg-gray-600" : "bg-gray-200"}
        `}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        {product.title}
      </h3>

      <p className="font-bold text-lg mb-3">
        ₹ {product.price}
      </p>

      <button
        onClick={() => navigate(`/product/${product.id}`)}
        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-500"
      >
        View
      </button>
    </div>
  );
}

export default ProductCard;