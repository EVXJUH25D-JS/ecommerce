const API_URL = "https://dummyjson.com";

// TODO: Add more fields later.
// For now, only these are used
class Product {
  constructor(id, title, brand, thumbnail) {
    this.id = id;
    this.title = title;
    this.brand = brand;
    this.thumbnail = thumbnail;
  }
}

async function apiGetProducts(limit, skip) {
  const response = await fetch(
    `${API_URL}/products?limit=${limit}&skip=${skip}`,
  );

  if (!response.ok) {
    const error = await response.json();
    console.error(error);
    throw new Error("Failed to fetch products");
  }

  const { products } = await response.json();
  return products.map(
    (product) =>
      new Product(product.id, product.title, product.brand, product.thumbnail),
  );
}

export { Product, apiGetProducts };
