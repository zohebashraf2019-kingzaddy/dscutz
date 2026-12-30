import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="h-section">We can’t find that page.</h1>
      <p className="mt-5">It may have moved when the site was rebuilt.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/" className="btn btn-silver">Go to the home page</Link><Link href="/shop" className="btn btn-line">Go to the shop</Link></div>
    </div>
  );
}
