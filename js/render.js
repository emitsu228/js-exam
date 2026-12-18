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
        if (products.length === 0) {
        container.textContent = "Ничего не найдено";
        return;
        }
    });
}

const detailsContent = document.querySelector("#details-content");

export function renderDetails(product) {
    detailsContent.innerHTML = `
        <img src="${product.thumbnail || ""}" alt="">
        <h2>${product.title || "Без названия"}</h2>
        <p>Цена: ${product.price ?? 0} $</p>
        <p>Рейтинг: ${product.rating ?? 0}</p>
        <p>Описание: ${product.description || "Нет описания"}</p>
        <p>Бренд: ${product.brand || "Не указан"}</p>
        <p>Категория: ${product.category || "Не указана"}</p>
        <p>Остаток: ${product.stock ?? 0}</p>
    `;
}

export function renderCategories(categories) {
    const select = document.querySelector("#category");

    categories.forEach(function (category) {
        select.innerHTML += `
            <option value="${category.slug}">
                ${category.name}
            </option>
        `;
    });
}