import { getProducts } from "@/lib/api";
import { formatBRL } from "@/utils/money";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">E-commerce</h1>
      <p className="text-sm text-zinc-500 mt-1">
        Produtos carregados: {products.length}
      </p>

      <ul className="mt-6 space-y-2">
        {products.slice(0, 5).map((p) => (
          <li key={p.id} className="flex items-center justify-between border rounded-lg p-3">
            <span className="line-clamp-1">{p.title}</span>
            <span className="font-semibold">{formatBRL(p.price)}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}