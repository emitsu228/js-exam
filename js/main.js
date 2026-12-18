import {
    getProducts,
    getProduct,
    searchProducts,
    getCategories,
    getCategoryProducts
} from "./api.js";

import {
    renderProducts,
    renderDetails,
    renderCategories
} from "./render.js";

const message = document.querySelector("#message");
const container = document.querySelector("#products");
const details = document.querySelector("#details");
const detailsContent = document.querySelector("#details-content");
const back = document.querySelector("#back");

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const count = document.querySelector("#count");
const controls = document.querySelector("#controls");

let timer;
let requestId = 0;

async function loadProducts() {
    const currentRequest = ++requestId;

    message.textContent = "Загрузка...";

    try {
        let products;
        const query = search.value.trim();
        const selectedCategory = category.value;

        if (query !== "") {
            products = await searchProducts(query);

            if (selectedCategory !== "") {
                const categoryProducts = await getCategoryProducts(selectedCategory);

                products = products.filter(function (product) {
                    return categoryProducts.some(function (item) {
                        return item.id === product.id;
                    });
                });
            }
        } else if (selectedCategory !== "") {
            products = await getCategoryProducts(selectedCategory);
            products = products.slice(0, 30);
        } else {
            products = await getProducts();
        }

        if (currentRequest !== requestId) {
            return;
        }

        renderProducts(products);
        count.textContent = "Показано товаров: " + products.length;
        message.textContent = "";

    } catch (error) {
        if (currentRequest === requestId) {
            message.textContent = error.message;
            container.innerHTML = "";
            count.textContent = "";
        }
    }
}

async function loadCategories() {
    try {
        const categories = await getCategories();
        renderCategories(categories);
    } catch (error) {
        message.textContent = error.message;
    }
}

async function openProduct(id) {
    container.hidden = true;
    controls.hidden = true;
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
    controls.hidden = false;
});

search.addEventListener("input", function () {
    clearTimeout(timer);

    timer = setTimeout(function () {
        loadProducts();
    }, 400);
});

category.addEventListener("change", function () {
    clearTimeout(timer);
    loadProducts();
});

loadProducts();
loadCategories();