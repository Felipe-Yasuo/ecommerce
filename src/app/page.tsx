import { getProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="space-y-6">
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Grid responsivo + card reutilizável (Next/Image + Tailwind)
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
}