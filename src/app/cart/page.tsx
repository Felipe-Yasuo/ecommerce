"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatBRL } from "@/utils/money";

export default function CartPage() {
    const { items, subtotal, inc, dec, remove, clear } = useCart();

    if (items.length === 0) {
        return (
            <main className="rounded-2xl border bg-white p-8 text-center shadow-sm">
                <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
                <p className="mt-2 text-zinc-600">Adicione produtos para ver eles aqui.</p>
                <Link
                    href="/"
                    className="mt-6 inline-block rounded-xl bg-zinc-900 px-5 py-3 font-medium text-white hover:bg-zinc-800"
                >
                    Voltar para produtos
                </Link>
            </main>
        );
    }

    return (
        <main className="space-y-6">
            <section className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold">Carrinho</h1>
                    <p className="text-sm text-zinc-600">
                        Gerencie quantidades e confira o subtotal.
                    </p>
                </div>

                <button
                    onClick={clear}
                    className="rounded-xl border px-4 py-2 font-medium hover:bg-zinc-100"
                >
                    Limpar
                </button>
            </section>

            <section className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-3 lg:col-span-2">
                    {items.map(({ product, qty }) => (
                        <article
                            key={product.id}
                            className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm"
                        >
                            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-50">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-contain p-3"
                                    sizes="96px"
                                />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs text-zinc-500">{product.category}</p>
                                <p className="line-clamp-2 font-medium">{product.title}</p>
                                <p className="mt-2 font-semibold">{formatBRL(product.price)}</p>

                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <div className="inline-flex items-center overflow-hidden rounded-xl border">
                                        <button
                                            onClick={() => dec(product.id)}
                                            className="px-3 py-2 hover:bg-zinc-100"
                                            aria-label="Diminuir"
                                        >
                                            −
                                        </button>
                                        <span className="px-4 py-2 text-sm font-semibold">{qty}</span>
                                        <button
                                            onClick={() => inc(product.id)}
                                            className="px-3 py-2 hover:bg-zinc-100"
                                            aria-label="Aumentar"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => remove(product.id)}
                                        className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-zinc-100"
                                    >
                                        Remover
                                    </button>

                                    <Link
                                        href={`/product/${product.id}`}
                                        className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-zinc-100"
                                    >
                                        Ver produto
                                    </Link>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="text-sm text-zinc-500">Total</p>
                                <p className="font-bold">{formatBRL(product.price * qty)}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-semibold">Resumo</h2>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-zinc-600">Subtotal</span>
                        <span className="font-bold">{formatBRL(subtotal)}</span>
                    </div>

                    <button
                        disabled
                        className="mt-5 w-full rounded-xl bg-zinc-200 px-4 py-3 font-medium text-zinc-600"
                        title="Checkout fica para uma etapa futura"
                    >
                        Finalizar compra (futuro)
                    </button>

                    <p className="mt-3 text-xs text-zinc-500">
                        * Checkout/ pagamentos a gente pode simular depois.
                    </p>
                </aside>
            </section>
        </main>
    );
}