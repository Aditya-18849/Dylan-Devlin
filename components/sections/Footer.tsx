import { INSTAGRAM_URL, nav, site, TRIBE_URL } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink px-5 pb-8 pt-16 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-6xl">{site.name}</p>
            <p className="eyebrow mt-3 text-steel">Strength · Physique · Performance</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="md:space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-block py-3 text-sm md:py-0 text-steel transition-colors hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="md:space-y-3 md:col-span-4">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-sm md:py-0 text-bone transition-colors hover:text-lime">
                Instagram — {site.handle} ↗
              </a>
            </li>
            <li>
              <a href={TRIBE_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-sm md:py-0 text-steel transition-colors hover:text-bone">
                {site.tribe.name} — {site.tribe.handle} ↗
              </a>
            </li>
            <li>
              <a href="#top" className="inline-block py-3 text-sm md:py-0 text-steel transition-colors hover:text-bone">
                Back to top ↑
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-bone/10 pt-6 text-[0.72rem] leading-relaxed text-steel/60 md:flex-row md:justify-between">
          <p>
            Independent concept demo — not an official website of {site.name} or {site.tribe.name}, and not commissioned or approved by either.
          </p>
          <p>Photos are from Dylan&rsquo;s public Instagram. Remaining image slots are placeholders pending approved assets.</p>
        </div>
      </div>
    </footer>
  );
}
