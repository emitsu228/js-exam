const URL = "https://dummyjson.com/products";

export async function getProducts() {
    const response = await fetch(URL + "?limit=30");

    if (!response.ok) {
        throw new Error("Ошибка загрузки товаров");
    }

    const data = await response.json();
    return data.products;
}

export async function getProduct(id) {
    const response = await fetch(URL + "/" + id);

    if (response.status === 404) {
        throw new Error("Товар не найден");
    }

    if (!response.ok) {
        throw new Error("Ошибка загрузки товара");
    }

    return await response.json();
}

export async function searchProducts(query) {
    const response = await fetch(
        URL + "/search?q=" + encodeURIComponent(query) + "&limit=30"
    );

    if (!response.ok) {
        throw new Error("Ошибка поиска");
    }

    const data = await response.json();
    return data.products;
}

export async function getCategories() {
    const response = await fetch(URL + "/categories");

    if (!response.ok) {
        throw new Error("Ошибка загрузки категорий");
    }

    return await response.json();
}

export async function getCategoryProducts(category) {
    const response = await fetch(
        URL + "/category/" + encodeURIComponent(category) + "?limit=0"
    );

    if (!response.ok) {
        throw new Error("Ошибка загрузки категории");
    }

    const data = await response.json();
    return data.products;
}