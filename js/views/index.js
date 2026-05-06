import { apiGetProducts } from "../api/product.js";
import { addProductToCart } from "../cart.js";
import { renderCartContent } from "./cart.js";

const recommendedProductsGrid = document.getElementById(
  "recommended-products-grid",
);
const featuredProductsGrid = document.getElementById("featured-products-grid");
const expandRecommendedProductsBtn = document.getElementById(
  "expand-recommended-products-btn",
);
const expandFeaturedProductsBtn = document.getElementById(
  "expand-featured-products-btn",
);

const START_PRODUCT_AMOUNT = 4;
const EXPANDED_PRODUCT_AMOUNT = START_PRODUCT_AMOUNT * 3;

fetchAndRenderFeaturedProducts(START_PRODUCT_AMOUNT);
fetchAndRenderRecommendedProducts(START_PRODUCT_AMOUNT);

expandFeaturedProductsBtn.addEventListener("click", () => {
  fetchAndRenderFeaturedProducts(EXPANDED_PRODUCT_AMOUNT);
});

expandRecommendedProductsBtn.addEventListener("click", () => {
  fetchAndRenderRecommendedProducts(EXPANDED_PRODUCT_AMOUNT);
});

function fetchAndRenderFeaturedProducts(limit) {
  apiGetProducts(limit, 0)
    .then((products) => {
      renderProductGrid(featuredProductsGrid, products);
    })
    .catch((error) => {
      featuredProductsGrid.append(createErrorDescription(error));
      console.error(error);
    });
}

function fetchAndRenderRecommendedProducts(limit) {
  apiGetProducts(limit, EXPANDED_PRODUCT_AMOUNT)
    .then((products) => {
      renderProductGrid(recommendedProductsGrid, products);
    })
    .catch((error) => {
      recommendedProductsGrid.append(createErrorDescription(error));
      console.error(error);
    });
}

function renderProductGrid(gridElement, products) {
  gridElement.textContent = "";

  for (const product of products) {
    const productCard = createProductCard(product);

    gridElement.append(productCard);
  }
}

function createProductCard(product) {
  const link = document.createElement("a");
  link.href = "/product.html?productId=" + product.id;
  link.classList.add("product-card-link");

  const article = document.createElement("article");
  const imgWrapper = document.createElement("div");
  const info = document.createElement("div");
  const thumbnail = document.createElement("img");
  const title = document.createElement("h3");
  const brand = document.createElement("p");

  article.classList.add("product-card");
  imgWrapper.classList.add("product-card-img-wrapper");
  info.classList.add("product-info");
  thumbnail.setAttribute("width", "100%");

  thumbnail.src = product.thumbnail;
  title.textContent = product.title;
  brand.textContent = product.brand;

  imgWrapper.append(thumbnail);
  info.append(title, brand);
  article.append(imgWrapper, info);
  link.append(article)

  // TODO: Remove later
  const tempBtn = document.createElement("button");
  tempBtn.textContent = "Add to cart";

  tempBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    event.preventDefault();
    const cart = addProductToCart(product);
    renderCartContent(cart);
  });

  article.append(tempBtn);

  return link;
}

function createErrorDescription(error) {
  const p = document.createElement("p");

  p.textContent = error;
  p.classList.add("error");

  return p;
}
