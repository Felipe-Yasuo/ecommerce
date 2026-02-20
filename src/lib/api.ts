import type { Product } from "@/types/product";

const BASE_URL = "https://fakestoreapi.com";

export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${BASE_URL}/products`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Falha ao buscar produtos");
    }

    return res.json();
}

export async function getProductById(id: number): Promise<Product> {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Falha ao buscar produto");
    }

    return res.json();
}