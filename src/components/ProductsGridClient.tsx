"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";
import { FiltersBar } from "@/components/FiltersBar";

type SortOption = "relevance" | "price_asc" | "price_desc" | "title_asc" | "title_desc";

function normalize(s: string) {
    return s.trim().toLowerCase();
}

function buildCategories(products: Product[]) {
    return Array.from(new Set(products.map((p) => p.category))).sort();
}

export function ProductsGridClient({ products }: { products: Product[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // ✅ Fonte da URL (estado "persistente")
    const urlQuery = searchParams.get("q") ?? "";
    const urlCategory = searchParams.get("cat") ?? "all";
    const urlSort = (searchParams.get("sort") ?? "relevance") as SortOption;

    // ✅ Estado local (digitação lisa)
    const [query, setQuery] = useState(urlQuery);
    const [category, setCategory] = useState(urlCategory);
    const [sort, setSort] = useState<SortOption>(urlSort);

    // ✅ Se o usuário abrir link com querystring, sincroniza pro estado local
    useEffect(() => setQuery(urlQuery), [urlQuery]);
    useEffect(() => setCategory(urlCategory), [urlCategory]);
    useEffect(() => setSort(urlSort), [urlSort]);

    const categories = useMemo(() => buildCategories(products), [products]);

    // ✅ Debounce: só atualiza URL depois de "parar de digitar"
    useEffect(() => {
        const t = setTimeout(() => {
            const sp = new URLSearchParams(searchParams.toString());

            const q = query.trim();
            q ? sp.set("q", q) : sp.delete("q");

            if (category && category !== "all") sp.set("cat", category);
            else sp.delete("cat");

            if (sort && sort !== "relevance") sp.set("sort", sort);
            else sp.delete("sort");

            const qs = sp.toString();
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
        }, 300);

        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query, category, sort, pathname, router]);

    const filtered = useMemo(() => {
        const q = normalize(query);

        let list = products;

        if (category !== "all") {
            list = list.filter((p) => p.category === category);
        }
        if (q) {
            list = list.filter((p) => normalize(p.title).includes(q));
        }

        const sorted = [...list];
        switch (sort) {
            case "price_asc":
                sorted.sort((a, b) => a.price - b.price);
                break;
            case "price_desc":
                sorted.sort((a, b) => b.price - a.price);
                break;
            case "title_asc":
                sorted.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case "title_desc":
                sorted.sort((a, b) => b.title.localeCompare(a.title));
                break;
            default:
                break;
        }

        return sorted;
    }, [products, query, category, sort]);

    function clearAll() {
        setQuery("");
        setCategory("all");
        setSort("relevance");
        router.replace(pathname, { scroll: false });
    }

    return (
        <div className="space-y-6">
            <FiltersBar
                query={query}
                category={category}
                sort={sort}
                categories={categories}
                onChange={(next) => {
                    if (next.query !== undefined) setQuery(next.query);
                    if (next.category !== undefined) setCategory(next.category);
                    if (next.sort !== undefined) setSort(next.sort);
                }}
                onClear={clearAll}
            />

            <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-600">
                    Mostrando <span className="font-semibold">{filtered.length}</span> produto(s)
                </p>
            </div>

            {filtered.length === 0 ? (
                <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
                    <h2 className="text-lg font-semibold">Nenhum resultado</h2>
                    <p className="mt-2 text-sm text-zinc-600">
                        Tente mudar a busca, categoria ou ordenação.
                    </p>
                </div>
            ) : (
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filtered.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </section>
            )}
        </div>
    );
}