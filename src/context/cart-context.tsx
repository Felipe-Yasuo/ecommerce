"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import type { Product } from "@/types/product";

export type CartItem = {
    product: Product;
    qty: number;
};

type State = {
    items: CartItem[];
};

type Action =
    | { type: "SET"; state: State }
    | { type: "ADD"; product: Product }
    | { type: "INC"; productId: number }
    | { type: "DEC"; productId: number }
    | { type: "REMOVE"; productId: number }
    | { type: "CLEAR" };

const STORAGE_KEY = "ecommerce_cart_v1";

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "SET":
            return action.state;

        case "ADD": {
            const existing = state.items.find((i) => i.product.id === action.product.id);
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        i.product.id === action.product.id ? { ...i, qty: i.qty + 1 } : i
                    ),
                };
            }
            return { items: [...state.items, { product: action.product, qty: 1 }] };
        }

        case "INC":
            return {
                items: state.items.map((i) =>
                    i.product.id === action.productId ? { ...i, qty: i.qty + 1 } : i
                ),
            };

        case "DEC":
            return {
                items: state.items
                    .map((i) =>
                        i.product.id === action.productId ? { ...i, qty: i.qty - 1 } : i
                    )
                    .filter((i) => i.qty > 0),
            };

        case "REMOVE":
            return { items: state.items.filter((i) => i.product.id !== action.productId) };

        case "CLEAR":
            return { items: [] };

        default:
            return state;
    }
}

type CartContextValue = {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
    add: (p: Product) => void;
    inc: (id: number) => void;
    dec: (id: number) => void;
    remove: (id: number) => void;
    clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, { items: [] });

    // Load do localStorage (client-only)
    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        try {
            const parsed = JSON.parse(raw) as State;
            if (parsed?.items) dispatch({ type: "SET", state: parsed });
        } catch {
            // ignore
        }
    }, []);

    // Persist
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const totalItems = useMemo(
        () => state.items.reduce((acc, i) => acc + i.qty, 0),
        [state.items]
    );

    const subtotal = useMemo(
        () => state.items.reduce((acc, i) => acc + i.qty * i.product.price, 0),
        [state.items]
    );

    const value: CartContextValue = useMemo(
        () => ({
            items: state.items,
            totalItems,
            subtotal,
            add: (p) => dispatch({ type: "ADD", product: p }),
            inc: (id) => dispatch({ type: "INC", productId: id }),
            dec: (id) => dispatch({ type: "DEC", productId: id }),
            remove: (id) => dispatch({ type: "REMOVE", productId: id }),
            clear: () => dispatch({ type: "CLEAR" }),
        }),
        [state.items, totalItems, subtotal]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart precisa estar dentro de <CartProvider />");
    return ctx;
}