import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";

function Home() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  const limit = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${(page - 1) * limit}`;

      if (query) {
        url = `https://dummyjson.com/products/search?q=${query}`;
      } else if (category) {
        url = `https://dummyjson.com/products/category/${category}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      let result = data.products;

      if (sort === "low") {
        result = [...result].sort((a, b) => a.price - b.price);
      } else if (sort === "high") {
        result = [...result].sort((a, b) => b.price - a.price);
      }

      setProducts(result);
    };

    const timer = setTimeout(fetchProducts, 500);
    return () => clearTimeout(timer);
  }, [query, page, sort, category]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <SearchBar query={query} setQuery={setQuery} setPage={setPage} />

      <div style={{ marginTop: "10px" }}>
        <select onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All Categories</option>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Laptops</option>
          <option value="fragrances">Fragrances</option>
          <option value="skincare">Skincare</option>
        </select>

        <select
          onChange={(e) => setSort(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="">Sort</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {!query && <Pagination page={page} setPage={setPage} />}
    </div>
  );
}

export default Home;