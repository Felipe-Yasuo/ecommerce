export default function LoadingProduct() {
    return (
        <main className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border bg-white p-4 shadow-sm">
                <div className="aspect-square animate-pulse rounded-xl bg-zinc-100" />
            </section>

            <section className="space-y-4">
                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <div className="h-3 w-24 animate-pulse rounded bg-zinc-100" />
                    <div className="mt-3 h-7 w-3/4 animate-pulse rounded bg-zinc-100" />
                    <div className="mt-4 h-9 w-40 animate-pulse rounded bg-zinc-100" />

                    <div className="mt-6 flex gap-3">
                        <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-100" />
                        <div className="h-12 w-28 animate-pulse rounded-xl bg-zinc-100" />
                    </div>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <div className="h-5 w-40 animate-pulse rounded bg-zinc-100" />
                    <div className="mt-3 space-y-2">
                        <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
                        <div className="h-4 w-11/12 animate-pulse rounded bg-zinc-100" />
                        <div className="h-4 w-10/12 animate-pulse rounded bg-zinc-100" />
                    </div>
                </div>
            </section>
        </main>
    );
}