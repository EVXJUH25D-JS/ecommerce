const API_URL = "https://dummyjson.com";

// TODO: Add more fields later.
// For now, only these are used
class Product {
  constructor(id, title, brand, thumbnail, price, description) {
    this.id = id;
    this.title = title;
    this.brand = brand;
    this.thumbnail = thumbnail;
    this.price = price;
    this.description = description;
  }

  static fromAPI(product) {
    return new Product(
      product.id,
      product.title,
      product.brand,
      product.thumbnail,
      product.price,
      product.description
    );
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
  return products.map((product) => Product.fromAPI(product));
}

async function apiGetProductById(productId) {
  const response = await fetch(`${API_URL}/products/${productId}`);

  if (!response.ok) {
    const error = await response.json();
    console.error(error);
    throw new Error("Failed to fetch product with id " + productId);
  }

  const product = await response.json();
  return Product.fromAPI(product);
}

export { Product, apiGetProducts, apiGetProductById };
