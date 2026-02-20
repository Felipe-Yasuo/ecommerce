"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export function Header() {
    const { totalItems } = useCart();

    return (
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link href="/" className="font-bold text-lg">
                    E-commerce
                </Link>

                <nav className="flex items-center gap-2 text-sm">
                    <Link href="/" className="rounded-md px-3 py-2 hover:bg-zinc-100">
                        Produtos
                    </Link>

                    <Link
                        href="/cart"
                        className="relative rounded-md px-3 py-2 hover:bg-zinc-100"
                    >
                        Carrinho
                        {totalItems > 0 && (
                            <span className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-zinc-900 px-2 py-0.5 text-xs font-semibold text-white">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}