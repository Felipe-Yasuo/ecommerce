import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatBRL } from "@/utils/money";

export function ProductCard({ product }: { product: Product }) {
    return (
        <article className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
            <Link href={`/product/${product.id}`} className="block">
                <div className="relative aspect-square bg-zinc-50">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-6 transition group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        priority={false}
                    />
                </div>

                <div className="space-y-2 p-4">
                    <p className="text-xs text-zinc-500">{product.category}</p>
                    <h3 className="line-clamp-2 font-medium">{product.title}</h3>
                    <p className="text-lg font-semibold">{formatBRL(product.price)}</p>
                    <p className="text-xs text-zinc-500">
                        Clique para ver detalhes →
                    </p>
                </div>
            </Link>
        </article>
    );
}