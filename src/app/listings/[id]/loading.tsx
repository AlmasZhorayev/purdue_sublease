export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl animate-pulse px-6 py-10">
      <div className="h-4 w-24 rounded bg-zinc-200" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="h-4 w-1/3 rounded bg-zinc-200" />
          <div className="h-9 w-3/4 rounded bg-zinc-200" />
          <div className="h-24 rounded-2xl bg-zinc-200" />
          <div className="h-48 rounded-2xl bg-zinc-200" />
        </div>
        <div className="h-64 rounded-2xl bg-zinc-200" />
      </div>
    </main>
  );
}
