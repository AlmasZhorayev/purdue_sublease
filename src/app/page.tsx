export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Purdue Sublease</h1>
      <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Find a sublease that fits your dates, budget, and classes, with clear warnings on
        listings that look like scams.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-zinc-700 dark:text-zinc-300">
        <li>Listings ranked by how well they match you, not by how recent they are</li>
        <li>Walking and bus times to the buildings you actually go to</li>
        <li>Flags for prices far below market and unapproved lease transfers</li>
      </ul>
      <p className="text-sm text-zinc-500">
        A student project, not affiliated with Purdue University. Always confirm with the
        leasing office before paying anything.
      </p>
    </main>
  );
}
