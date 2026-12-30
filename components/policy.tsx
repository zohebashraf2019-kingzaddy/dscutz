export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="wrap min-h-[80svh] pb-24 pt-36">
      <h1 className="h-section">{title}</h1>
      <div className="mt-10 max-w-2xl space-y-4 [&_h2]:pt-6 [&_h2]:text-3xl">{children}</div>
    </article>
  );
}
