const BASE_URL = "https://dummyjson.com/products";

export const getProducts = async (limit = 8, skip = 0) => {
  const res = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
  return res.json();
};

export const searchProducts = async (query) => {
  const res = await fetch(`${BASE_URL}/search?q=${query}`);
  return res.json();
};

export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories`);
  return res.json();
};

export const getByCategory = async (category) => {
  const res = await fetch(`${BASE_URL}/category/${category}`);
  return res.json();
};