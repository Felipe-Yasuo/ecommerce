import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/api";
import { formatBRL } from "@/utils/money";

type PageProps = {
    params: { id: string };
};

export default async function ProductPage({ params }: PageProps) {
    const id = Number(params.id);

    if (!Number.isFinite(id)) notFound();

    let product;
    try {
        product = await getProductById(id);
    } catch {
        notFound();
    }

    return (
        <main className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border bg-white p-4 shadow-sm">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-50">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-8"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                    />
                </div>
            </section>

            <section className="space-y-4">
                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <p className="text-xs text-zinc-500">{product.category}</p>
                    <h1 className="mt-2 text-2xl font-bold">{product.title}</h1>
                    <p className="mt-3 text-3xl font-semibold">{formatBRL(product.price)}</p>

                    {product.rating && (
                        <p className="mt-2 text-sm text-zinc-600">
                            ⭐ {product.rating.rate} ({product.rating.count} avaliações)
                        </p>
                    )}

                    <div className="mt-5 flex gap-3">
                        <button
                            disabled
                            className="w-full rounded-xl bg-zinc-200 px-4 py-3 font-medium text-zinc-600"
                            title="Vamos habilitar na etapa 4"
                        >
                            Adicionar ao carrinho (Etapa 4)
                        </button>

                        <a
                            href="/"
                            className="rounded-xl border px-4 py-3 font-medium hover:bg-zinc-100"
                        >
                            Voltar
                        </a>
                    </div>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-semibold">Descrição</h2>
                    <p className="mt-2 leading-relaxed text-zinc-700">
                        {product.description}
                    </p>
                </div>
            </section>
        </main>
    );
}