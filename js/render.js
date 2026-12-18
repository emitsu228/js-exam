import { prepareProduct } from "./data.js";

const container = document.querySelector("#products");

export function renderProducts(products) {
    container.innerHTML = "";

    products.forEach(function (item) {
        const product = prepareProduct(item);

        container.innerHTML += `
            <div class="card" data-id="${product.id}">
                <img src="${product.thumbnail}" alt="">
                <h3>${product.title}</h3>
                <p>Цена: ${product.price} $</p>
                <p>Рейтинг: ${product.rating}</p>
            </div>
        `;
    });
}