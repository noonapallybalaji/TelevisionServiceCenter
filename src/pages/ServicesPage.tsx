import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ButtonLink, Container, Picture, Section, SectionHeading } from '../components/ui';
import { CtaBanner, PageHero, ProblemCard } from '../components/blocks';
import { SERVICES } from '../data/services';
import { PROBLEMS } from '../data/content';
import { LINKS } from '../config/site';
import { whatsappLink } from '../lib/whatsapp';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Our services"
        title="TV repair services for every major TV type"
        text="Select your TV type to see common problems, what a repair may involve and answers to frequent questions."
        actions={
          <>
            <ButtonLink href="/book-service" size="lg" icon="calendar">
              Book a Service
            </ButtonLink>
            <ButtonLink href={LINKS.tel} size="lg" variant="ghostLight" icon="phone">
              Call Now
            </ButtonLink>
          </>
        }
      >
        <nav aria-label="Jump to a service" className="mt-8 flex flex-wrap justify-center gap-2">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 hover:bg-white/20">
              {s.shortName}
            </a>
          ))}
        </nav>
      </PageHero>

      <section aria-label="TV repair services" className="py-14 md:py-20">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-24">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition hover:shadow-card-hover sm:flex-row">
                  <Picture
                    image={s.image}
                    alt={s.imageAlt}
                    sizes="(min-width: 768px) 220px, 100vw"
                    className="block shrink-0 sm:w-48 lg:w-56"
                    imgClassName="aspect-[16/9] h-full w-full object-cover sm:aspect-auto"
                  />
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <div className="flex items-center gap-2 text-brand">
                      <Icon name={s.icon} size={18} />
                      <span className="text-xs font-bold uppercase tracking-[0.12em]">{s.shortName}</span>
                    </div>
                    <h2 className="mt-2 text-xl font-extrabold text-ink">
                      <Link to={s.path} className="after:absolute after:inset-0 focus-visible:outline-none">
                        {s.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.cardText}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {s.problems.slice(0, 3).map((p) => (
                        <li key={p.title} className="rounded-md bg-surface px-2 py-1 text-xs font-semibold text-navy">
                          {p.title}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand">
                      Learn more <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section labelledBy="problems-title" className="bg-surface">
        <SectionHeading
          id="problems-title"
          eyebrow="Start with the symptom"
          title="Not Sure Which Service You Need?"
          highlight="You Need?"
          text="Pick the problem you are seeing, or simply describe it to us when you book."
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PROBLEMS.map((p) => (
            <ProblemCard key={p.id} problem={p} />
          ))}
        </div>
      </Section>

      <Section labelledBy="help-title">
        <div className="grid items-center gap-8 overflow-hidden rounded-xl border border-line bg-white shadow-card lg:grid-cols-2">
          <Picture image="diagnostic-testing" sizes="(min-width: 1024px) 40vw, 100vw" className="block h-full" imgClassName="aspect-[16/10] h-full w-full object-cover" />
          <div className="p-6 pt-0 md:p-10 lg:pl-0">
            <h2 id="help-title" className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Don’t know your TV type?
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              That’s fine. Send us your TV brand and model number (usually printed on a label at the back of the TV) and we will identify
              it for you.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink('Hello Television Service Center, I am not sure of my TV type. My TV brand and model is: ')} variant="whatsapp" icon="whatsapp">
                Send model on WhatsApp
              </ButtonLink>
              <ButtonLink href="/book-service?type=not-sure" variant="outline" icon="calendar">
                Book a Service
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
