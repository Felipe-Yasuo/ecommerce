"use client";

type SortOption = "relevance" | "price_asc" | "price_desc" | "title_asc" | "title_desc";

type Props = {
    query: string;
    category: string;
    sort: SortOption;
    categories: string[];
    onChange: (next: { query?: string; category?: string; sort?: SortOption }) => void;
    onClear: () => void;
};

export function FiltersBar({
    query,
    category,
    sort,
    categories,
    onChange,
    onClear,
}: Props) {
    return (
        <section className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="grid gap-3 md:grid-cols-4">
                <div className="md:col-span-2">
                    <label className="text-sm font-medium">Buscar</label>
                    <input
                        value={query}
                        onChange={(e) => onChange({ query: e.target.value })}
                        placeholder="Ex: jacket, shirt..."
                        className="mt-1 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-zinc-900/20"
                    />
                </div>

                <div>
                    <label className="text-sm font-medium">Categoria</label>
                    <select
                        value={category}
                        onChange={(e) => onChange({ category: e.target.value })}
                        className="mt-1 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-zinc-900/20"
                    >
                        <option value="all">Todas</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="text-sm font-medium">Ordenar</label>
                    <select
                        value={sort}
                        onChange={(e) => onChange({ sort: e.target.value as SortOption })}
                        className="mt-1 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-zinc-900/20"
                    >
                        <option value="relevance">Relevância</option>
                        <option value="price_asc">Preço: menor → maior</option>
                        <option value="price_desc">Preço: maior → menor</option>
                        <option value="title_asc">Nome: A → Z</option>
                        <option value="title_desc">Nome: Z → A</option>
                    </select>
                </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-zinc-500">
                    Dica: os filtros ficam salvos na URL (bom pra compartilhar link).
                </p>
                <button
                    onClick={onClear}
                    className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-zinc-100"
                >
                    Limpar filtros
                </button>
            </div>
        </section>
    );
}