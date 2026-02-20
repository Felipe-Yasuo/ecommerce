import Link from "next/link";

export default function NotFound() {
    return (
        <main className="rounded-2xl border bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold">Página não encontrada</h1>
            <p className="mt-2 text-zinc-600">
                Esse produto não existe ou houve um problema ao carregar.
            </p>
            <Link
                href="/"
                className="mt-6 inline-block rounded-xl bg-zinc-900 px-5 py-3 font-medium text-white hover:bg-zinc-800"
            >
                Voltar para a Home
            </Link>
        </main>
    );
}