import { site } from "@/lib/site";

export function MobileBar() {
  const c = "grid min-h-14 flex-1 place-items-center font-semibold";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-gunmetal bg-obsidian pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={site.phoneHref} className={c}>Call</a>
      <a href={site.booking} target="_blank" rel="noopener" className={`${c} bg-silver text-obsidian`}>Book now</a>
      <a href={site.directions} target="_blank" rel="noopener" className={c}>Directions</a>
    </nav>
  );
}
