const SITE = 'https://fundament-studio.de';

type FooterLink = { label: string; url: string; external?: boolean };

const systemLinks: FooterLink[] = [
  { label: 'Angebote & Preise', url: `${SITE}/pakete` },
  { label: 'Design-Umsetzung', url: `${SITE}/design-umsetzung` },
  { label: 'Ghost-Website', url: `${SITE}/ghost-website` },
  { label: 'Technik-Mentoring', url: `${SITE}/technik-mentoring` },
  { label: 'Wartung & Support', url: `${SITE}/wartung-support` },
];

const studioLinks: FooterLink[] = [
  { label: 'Structure before Surface', url: `${SITE}/structure-before-surface` },
  { label: 'Impressum', url: `${SITE}/impressum` },
  { label: 'Datenschutz', url: `${SITE}/datenschutz` },
  { label: 'Visitenkarte', url: `${SITE}/visitenkarte` },
  { label: 'Entity-Grounding', url: '/entitaet', external: false },
];

const socialLinks: FooterLink[] = [
  { label: 'Instagram', url: 'https://instagram.com/fundament.studio/' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sophie-ischenko/' },
  { label: 'GitHub', url: 'https://github.com/sophie-ischenko' },
];

const contactLinks: FooterLink[] = [
  { label: 'sophie@fundament-studio.de', url: 'mailto:sophie@fundament-studio.de', external: false },
  { label: 'Termin vereinbaren', url: `${SITE}/projekt-starten` },
];

const vertragsLinks: FooterLink[] = [
  { label: 'Widerruf', url: 'https://shop.fundament-studio.de/withdrawal' },
  { label: 'Verträge hier kündigen', url: 'https://shop.fundament-studio.de/kuendigen' },
];

const linkClass =
  'group relative block w-fit max-w-full break-words text-sm leading-relaxed text-brand-text/75 transition-colors duration-300 hover:text-brand-text';

function Column({
  title,
  accent,
  links,
}: {
  title: string;
  accent: 'lime' | 'pink';
  links: FooterLink[];
}) {
  const bg = accent === 'lime' ? 'bg-brand-lime' : 'bg-brand-pink';
  return (
    <div>
      <h4
        className={`mb-6 inline-block ${bg} px-2 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-text`}
      >
        {title}
      </h4>
      <div className="space-y-4">
        {links.map((link) => {
          const external = link.external !== false && /^https?:/.test(link.url);
          return (
            <a
              key={link.label}
              href={link.url}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={linkClass}
            >
              <span>{link.label}</span>
              <span
                className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 ${bg} transition-transform duration-300 group-hover:scale-x-100`}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <div className="w-full max-w-[1400px] border-t border-brand-border pt-12">
      <div className="grid gap-16 lg:grid-cols-[minmax(0,4fr)_minmax(260px,1.4fr)] lg:gap-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <Column title="Systeme" accent="lime" links={systemLinks} />
          <Column title="Studio" accent="pink" links={studioLinks} />
          <Column title="Social" accent="lime" links={socialLinks} />
          <div>
            <Column title="Kontakt" accent="pink" links={contactLinks} />
            <p className="mt-7 max-w-xs text-xs uppercase leading-relaxed tracking-[0.15em] text-brand-text/75">
              WordPress + Oxygen · Ghost CMS
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-7 border-t border-brand-border pt-10 lg:items-end lg:border-t-0 lg:pt-0">
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex outline-none"
          >
            <span
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-7 w-7 rounded-full bg-brand-lime md:-right-4 md:-top-4 md:h-8 md:w-8"
            />
            <img
              src="/Logo_Fundament.svg"
              alt="Fundament Studio"
              className="relative z-10 h-32 w-auto md:h-40"
            />
          </a>
          <p className="max-w-sm text-left text-xs leading-relaxed text-brand-text/75 lg:text-right">
            Ich setze WordPress- und Ghost-Seiten um, begleite dich beim Verstehen deiner Technik
            und halte alles in Schuss. So kennst du dich in deiner digitalen Präsenz aus.
          </p>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-8 bg-brand-blue" />
            <span className="h-2 w-4 bg-brand-lime" />
            <span className="h-2 w-2 bg-brand-pink" />
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-7 text-center text-xs uppercase tracking-[0.12em] text-brand-text/75 sm:flex-row sm:text-left">
        <span>Informatik &amp; Design · Lemgo</span>
        <span>© {new Date().getFullYear()} Sophie Ischenko</span>
      </div>

      <nav
        aria-label="Vertragsangelegenheiten"
        className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-start"
      >
        {vertragsLinks.map((link) => (
          <a
            key={link.url}
            href={link.url}
            className="text-[11px] text-brand-text/75 underline underline-offset-4 transition-colors duration-300 hover:text-brand-text"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
