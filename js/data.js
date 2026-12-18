export function prepareProduct(product) {
    return {
        id: product.id,
        title: product.title || "Без названия",
        thumbnail: product.thumbnail || "",
        price: product.price ?? 0,
        rating: product.rating ?? 0
    };
}