import { apiGetProductById } from "../api/product.js";
import { addProductToCart } from "../cart.js";
import { renderCartContent } from "./cart.js";

const params = new URLSearchParams(window.location.search);
const productId = Number.parseInt(params.get("productId"));

const productHeading = document.getElementById("product-title");
const productThumbnailImg = document.getElementById("product-thumbnail");
const productDescriptionElement = document.getElementById("product-description");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const commentForm = document.getElementById("comment-form");
const commentInput = document.getElementById("comment-input");
const commentsList = document.getElementById("comments");
const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");

apiGetProductById(productId)
    .then((product) => {
        renderProduct(product);
        const meta = loadMetaForProduct(product.id);
        renderComments(meta.comments);
        renderLikesAndDislikes(meta.likes, meta.dislikes);
    })
    .catch(error => {
        console.error(error);
        // TODO: Show error message
    });

commentForm.addEventListener("submit", event => {
    event.preventDefault();

    const comment = commentInput.value;

    const meta = loadMetaForProduct(productId);
    meta.comments.push(comment);
    saveMetaForProduct(productId, meta);

    renderComments(meta.comments);

    commentInput.value = "";
});

likeBtn.addEventListener("click", () => {
    const meta = loadMetaForProduct(productId);
    meta.likes++;
    saveMetaForProduct(productId, meta);
    renderLikesAndDislikes(meta.likes, meta.dislikes);
});

dislikeBtn.addEventListener("click", () => {
    const meta = loadMetaForProduct(productId);
    meta.dislikes++;
    saveMetaForProduct(productId, meta);
    renderLikesAndDislikes(meta.likes, meta.dislikes);
});

function renderProduct(product) {
    productHeading.textContent = product.title;
    productThumbnailImg.src = product.thumbnail;
    productDescriptionElement.textContent = product.description;

    addToCartBtn.onclick = () => {
        const cart = addProductToCart(product);
        renderCartContent(cart);
    };
}

function renderComments(comments) {
    commentsList.textContent = "";

    for (const comment of comments) {
        const li = document.createElement("li");
        li.textContent = comment;
        commentsList.append(li);
    }
}

function renderLikesAndDislikes(likes, dislikes) {
    likeBtn.textContent = "Likes: " + likes;
    dislikeBtn.textContent = "Dislikes: " + dislikes;
}

function loadMetaForProduct(productId) {
    const meta = localStorage.getItem("product-meta-" + productId);
    return meta ? JSON.parse(meta) : {
        comments: [],
        likes: 0,
        dislikes: 0,
    };
}

function saveMetaForProduct(productId, meta) {
    localStorage.setItem("product-meta-" + productId, JSON.stringify(meta));
}