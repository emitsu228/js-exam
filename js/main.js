import { getProducts, getProduct } from "./api.js";
import { renderProducts, renderDetails } from "./render.js";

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

const container = document.querySelector("#products");
const details = document.querySelector("#details");
const back = document.querySelector("#back");
const detailsContent = document.querySelector("#details-content");

async function openProduct(id) {
    container.hidden = true;
    details.hidden = false;

    detailsContent.textContent = "Загрузка...";

    try {
        const product = await getProduct(id);
        renderDetails(product);
    } catch (error) {
        detailsContent.textContent = error.message;
    }
}

container.addEventListener("click", function (event) {
    const card = event.target.closest(".card");

    if (card) {
        openProduct(card.dataset.id);
    }
});

back.addEventListener("click", function () {
    details.hidden = true;
    container.hidden = false;
});