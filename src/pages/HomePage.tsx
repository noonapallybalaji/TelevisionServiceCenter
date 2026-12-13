import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ButtonLink, Container, IconBadge, Picture, Section, SectionHeading, ArrowLink } from '../components/ui';
import { CtaBanner, FaqAccordion, HowItWorks, ProblemCard, ServiceCard } from '../components/blocks';
import { SERVICES } from '../data/services';
import { GALLERY, HIGHLIGHTS, HOME_FAQS, PROBLEMS, WHY_US } from '../data/content';
import { LINKS, SITE } from '../config/site';
import { whatsappLink } from '../lib/whatsapp';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)',
          }}
        />
      </div>
      <Container className="relative grid items-center gap-10 pb-24 pt-10 md:pb-28 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-32 lg:pt-16">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-100 ring-1 ring-inset ring-white/15 sm:text-sm sm:normal-case sm:tracking-normal">
            <Icon name="mapPin" size={15} />
            TV Repair Services in {SITE.locality}
          </p>
          <h1 id="hero-title" className="text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Your TV Deserves <span className="text-brand-100">Expert&nbsp;Care.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Professional TV repair solutions for LED, LCD, OLED, QLED and Smart TVs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/book-service" size="lg" icon="calendar">
              Book a Service
            </ButtonLink>
            <ButtonLink href={LINKS.tel} size="lg" variant="ghostLight" icon="phone">
              Call Now
            </ButtonLink>
            <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp" icon="whatsapp">
              WhatsApp Us
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/75">
            {['Diagnosis before repair', 'Estimate & approval first', 'Tested before handover'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="checkCircle" size={17} className="text-success" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <Picture
            image="hero-tv-repair"
            priority
            sizes="(min-width: 1024px) 46vw, (min-width: 640px) 80vw, 100vw"
            className="block overflow-hidden rounded-3xl shadow-float ring-1 ring-white/10"
            imgClassName="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 text-ink shadow-float sm:left-auto sm:right-6 sm:w-auto sm:max-w-xs">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success-50 text-success-700">
              <Icon name="phone" size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted">Call or WhatsApp for enquiries</p>
              <a href={LINKS.tel} className="block text-base font-extrabold text-navy hover:text-brand">
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="absolute -top-4 left-4 hidden items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-sm font-bold text-navy shadow-float sm:flex">
            <Icon name="layers" size={17} className="text-brand" />8 TV types serviced
          </div>
        </div>
      </Container>
    </section>
  );
}

function Highlights() {
  return (
    <section aria-label="Service highlights" className="relative z-10 -mt-12 md:-mt-14">
      <Container>
        <ul className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-white p-3 shadow-card-hover sm:gap-4 sm:p-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="flex flex-col gap-3 rounded-xl p-3 sm:flex-row sm:items-start sm:p-4">
              <IconBadge name={h.icon} size="sm" />
              <div>
                <h2 className="text-[0.95rem] font-extrabold leading-snug text-ink">{h.title}</h2>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-muted sm:text-sm">{h.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Gallery() {
  return (
    <Section labelledBy="gallery-title" className="bg-surface">
      <SectionHeading
        id="gallery-title"
        eyebrow="Repair gallery"
        title="Inside a TV repair"
        text="From opening the panel to board-level diagnosis and testing, here is what careful TV repair work looks like."
      />
      <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        {GALLERY.map((g, i) => {
          const span =
            i === 0 ? 'col-span-2 row-span-2' : i === 1 ? 'row-span-2' : i >= 4 ? 'lg:col-span-2' : '';
          return (
            <li key={g.caption} className={`group relative overflow-hidden rounded-2xl ${span}`}>
              <Picture
                image={g.image}
                sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className="block h-full"
                imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/85 to-transparent p-3 pt-10 md:p-4 md:pt-12">
                <p className="text-xs font-bold text-white sm:text-sm">{g.caption}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />

      <Section labelledBy="problems-title">
        <SectionHeading
          id="problems-title"
          eyebrow="Common TV problems"
          title="What’s wrong with your TV?"
          text="Choose the problem that best matches what you are seeing. We will help you understand the cause and the next step."
          action={<ArrowLink href="/book-service">Describe a different problem</ArrowLink>}
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PROBLEMS.map((p) => (
            <ProblemCard key={p.id} problem={p} />
          ))}
        </div>
      </Section>

      <Section labelledBy="services-title" className="bg-surface">
        <SectionHeading
          id="services-title"
          eyebrow="TV repair services"
          title="Repairs for every major TV technology"
          text="Each TV technology fails in its own way. Explore the service that matches your TV."
          action={
            <ButtonLink href="/serives.html" variant="outline" size="sm" iconRight="arrowRight">
              All services
            </ButtonLink>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </Section>

      <Section labelledBy="how-title">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="A simple, transparent repair process"
          text="You stay informed at every step, and nothing is repaired without your approval."
        />
        <HowItWorks />
      </Section>

      <Section labelledBy="why-title" className="bg-navy text-white">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="relative order-last lg:order-first">
            <Picture
              image="diagnostic-testing"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="block overflow-hidden rounded-3xl ring-1 ring-white/10"
              imgClassName="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
          </div>
          <div>
            <SectionHeading
              id="why-title"
              eyebrow="Why choose us"
              title="A repair approach built on clarity"
              text="We believe you should understand what is wrong with your TV and what a repair involves before you decide."
              dark
            />
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY_US.map((w) => (
                <li key={w.title} className="flex gap-4">
                  <IconBadge name={w.icon} tone="light" size="sm" />
                  <div>
                    <h3 className="font-extrabold text-white">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{w.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Gallery />

      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              id="faq-title"
              eyebrow="FAQs"
              title="Frequently asked questions"
              text="Can’t find your answer? Our team is happy to help."
            />
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={LINKS.tel} variant="outline" icon="phone">
                {SITE.phoneDisplay}
              </ButtonLink>
              <ButtonLink href={whatsappLink('Hello Television Service Center, I have a question about TV repair: ')} variant="whatsapp" icon="whatsapp">
                Ask on WhatsApp
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-muted">
              Looking for something specific? See our{' '}
              <Link to="/serives.html" className="font-semibold text-brand hover:underline">
                services
              </Link>{' '}
              or{' '}
              <Link to="/contact.html" className="font-semibold text-brand hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
