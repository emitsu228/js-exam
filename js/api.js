const URL = "https://dummyjson.com/products";

export async function getProducts() {
    const response = await fetch(URL + "?limit=30");

    if (!response.ok) {
        throw new Error("Ошибка загрузки товаров");
    }

    const data = await response.json();
    return data.products;
}