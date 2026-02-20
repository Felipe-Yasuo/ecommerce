import Link from "next/link";

export function Header() {
    return (
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link href="/" className="font-bold text-lg">
                    E-commerce
                </Link>

                <nav className="flex items-center gap-4 text-sm">
                    <Link
                        href="/"
                        className="rounded-md px-3 py-2 hover:bg-zinc-100"
                    >
                        Produtos
                    </Link>
                    <Link
                        href="/cart"
                        className="rounded-md px-3 py-2 hover:bg-zinc-100"
                    >
                        Carrinho
                    </Link>
                </nav>
            </div>
        </header>
    );
}