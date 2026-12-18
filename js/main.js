import { getProducts } from "./api.js";
import { renderProducts } from "./render.js";

const message = document.querySelector("#message");

async function loadProducts() {
    message.textContent = "Загрузка...";

    try {
        const products = await getProducts();

        renderProducts(products);

        message.textContent = "";
    } catch (error) {
        message.textContent = error.message;
    }
}

loadProducts();