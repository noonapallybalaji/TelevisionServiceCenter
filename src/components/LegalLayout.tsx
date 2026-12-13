import type { ReactNode } from 'react';
import { Container } from './ui';
import { PageHero } from './blocks';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export function LegalLayout({
  title,
  crumb,
  intro,
  updated,
  sections,
}: {
  title: string;
  crumb: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: crumb }]} title={title} text={intro}>
        <p className="mt-5 text-sm font-semibold text-white/60">Last updated: {updated}</p>
      </PageHero>
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-14">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">On this page</p>
            <ol className="space-y-1 rounded-2xl border border-line bg-surface p-3 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 rounded-lg px-2.5 py-1.5 font-semibold text-ink hover:bg-white hover:text-brand">
                    <span className="w-5 shrink-0 text-muted">{i + 1}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="prose-legal max-w-3xl">
            {sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id} className={i === 0 ? '!mt-0' : ''}>
                  {i + 1}. {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </Container>
    </>
  );
}

/** Highlighted note marking a policy point the business must confirm before it can be stated. */
export function ConfirmNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900" role="note">
      <p className="!mt-0 font-bold !text-amber-900">Requires business confirmation</p>
      <p className="!mt-1 !text-amber-900">{children}</p>
    </div>
  );
}
