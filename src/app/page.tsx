import { getProducts } from "@/lib/api";
import { ProductsGridClient } from "@/components/ProductsGridClient";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="space-y-6">
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Busca, filtro e ordenação com estado sincronizado na URL.
        </p>
      </section>

      <ProductsGridClient products={products} />
    </main>
  );
}