"use client";

import type { Product } from "@/types/product";
import { useCart } from "@/context/cart-context";

export function AddToCartButton({ product }: { product: Product }) {
    const { add } = useCart();

    return (
        <button
            onClick={() => add(product)}
            className="w-full rounded-xl bg-zinc-900 px-4 py-3 font-medium text-white hover:bg-zinc-800"
        >
            Adicionar ao carrinho
        </button>
    );
}