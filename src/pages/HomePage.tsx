import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ButtonLink, Container, Picture, Section, SectionHeading } from '../components/ui';
import { BrandStrip, CtaBanner, FaqAccordion, HowItWorks, ProblemCard, ServiceCard } from '../components/blocks';
import { SERVICES } from '../data/services';
import { BRANDS, GALLERY, HIGHLIGHTS, HOME_FAQS, PROBLEMS, WHY_US } from '../data/content';
import type { ImageKey } from '../data/images';
import { LINKS, SITE } from '../config/site';
import { whatsappLink } from '../lib/whatsapp';

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <Picture image="hero-wide" priority sizes="100vw" className="absolute inset-0 -z-20 block" imgClassName="h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
      <Container className="flex min-h-[34rem] flex-col items-center justify-center pb-28 pt-14 text-center md:min-h-[38rem] md:pb-32 lg:min-h-[40rem]">
        <p className="inline-flex items-center gap-2 text-base font-medium text-white/90 sm:text-xl">
          <Icon name="mapPin" size={18} className="text-brand-100" />
          TV Repair Services in {SITE.locality}
        </p>
        <h1 id="hero-title" className="mt-4 max-w-4xl text-[2.5rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
          Your TV Deserves Expert&nbsp;Care.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
          Professional TV repair solutions for LED, LCD, OLED, QLED and Smart TVs.
        </p>
        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <a
            href={LINKS.tel}
            className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand shadow-float transition hover:bg-brand-50"
          >
            <Icon name="phone" size={18} />
            Call Now: {SITE.phoneDisplay}
          </a>
          <ButtonLink href="/book-service" size="lg" icon="calendar" className="!rounded-full">
            Book a Service
          </ButtonLink>
          <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp" icon="whatsapp" className="!rounded-full">
            WhatsApp Us
          </ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/85">
          {['Diagnosis before repair', 'Estimate & approval first', 'Tested before handover'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Icon name="checkCircle" size={17} className="text-success" />
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Highlights() {
  return (
    <section aria-label="Service highlights" className="relative z-10 -mt-20">
      <Container>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="flex flex-col items-center rounded-md bg-white px-3 py-6 text-center shadow-card-hover sm:px-5 sm:py-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white sm:h-16 sm:w-16">
                <Icon name={h.icon} size={26} />
              </span>
              <h2 className="mt-4 text-[1rem] font-bold leading-snug text-ink sm:text-lg">{h.title}</h2>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted sm:text-sm">{h.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Welcome() {
  const brandLinks = BRANDS.map((b) => b.name);
  return (
    <Section labelledBy="welcome-title" className="!pt-16 md:!pt-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Picture
          image="technician-tv-shop"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="block overflow-hidden rounded-md shadow-card"
          imgClassName="aspect-[4/3] w-full object-cover"
        />
        <div>
          <h2 id="welcome-title" className="text-[1.75rem] font-bold leading-tight tracking-tight text-brand sm:text-3xl md:text-[2.25rem]">
            Welcome to {SITE.name}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Is your TV acting up? We help households in {SITE.locality} understand what has gone wrong and get their TV working again where
            repair is possible. We work on LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs from all major brands. Every repair starts
            with a proper diagnosis and a clear estimate, and work begins only with your approval.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {brandLinks.map((name) => (
              <li key={name}>
                <Link
                  to={`/book-service?brand=${encodeURIComponent(name)}`}
                  className="group flex items-center gap-2 text-[0.95rem] font-medium text-ink hover:text-brand"
                >
                  <Icon name="chevronRight" size={16} className="text-brand transition-transform group-hover:translate-x-0.5" />
                  {name} TV Repair
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/about.html">Read More</ButtonLink>
            <ButtonLink href="/book-service" variant="outline" icon="calendar">
              Book a Service
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

const WHY_CARDS: { image: ImageKey; title: string; text: string }[] = [
  {
    image: 'technician-tv-board',
    title: 'Diagnosis Comes First',
    text: 'We inspect your TV to find the real cause of the fault before recommending any repair, instead of guessing.',
  },
  {
    image: 'technician-screwdriver',
    title: 'Careful Workmanship',
    text: 'Modern TVs have thin panels and delicate connections. We handle every TV with care and test it after the repair.',
  },
  {
    image: 'circuit-board-macro',
    title: 'Estimate & Your Approval',
    text: 'You receive a clear estimate and decide whether to proceed. No repair work starts without your go-ahead.',
  },
];

function WhyChooseUs() {
  const extra = WHY_US.filter((w) => ['Clear explanations', 'All major TV technologies', 'Easy to reach'].includes(w.title));
  return (
    <Section labelledBy="why-title">
      <SectionHeading
        id="why-title"
        title="Why Choose Us"
        highlight="Choose Us"
        text="A repair approach built on clarity: you understand what is wrong with your TV and what a repair involves before you decide."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {WHY_CARDS.map((c) => (
          <article key={c.title} className="flex flex-col overflow-hidden rounded-md bg-white shadow-card">
            <Picture image={c.image} sizes="(min-width: 768px) 33vw, 100vw" imgClassName="aspect-[3/2] w-full object-cover" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-ink">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
              <ButtonLink href={LINKS.tel} size="sm" icon="phone" className="mt-5 self-start">
                Call Now: {SITE.phoneDisplay}
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-3">
        {extra.map((w) => (
          <li key={w.title} className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-circle">
              <Icon name={w.icon} size={22} />
            </span>
            <div>
              <h3 className="font-bold text-ink">{w.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{w.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Gallery() {
  return (
    <Section labelledBy="gallery-title" className="bg-surface">
      <SectionHeading
        id="gallery-title"
        title="Repair Gallery"
        text="From opening the panel to board-level diagnosis and testing, here is what careful TV repair work looks like."
      />
      <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        {GALLERY.map((g, i) => {
          const span = i === 0 ? 'col-span-2 row-span-2' : i === 1 ? 'row-span-2' : i >= 4 ? 'lg:col-span-2' : '';
          return (
            <li key={g.caption} className={`group relative overflow-hidden rounded-md ${span}`}>
              <Picture
                image={g.image}
                sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className="block h-full"
                imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-10 md:p-4 md:pt-12">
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
      <Welcome />

      <section aria-labelledby="brands-title" className="border-y border-line bg-white py-10 md:py-12">
        <Container>
          <h2 id="brands-title" className="sr-only">
            TV brands we repair
          </h2>
          <BrandStrip />
        </Container>
      </section>

      <Section labelledBy="problems-title">
        <SectionHeading
          id="problems-title"
          eyebrow="Our expertise"
          title="Common TV Problems"
          highlight="TV Problems"
          text="We help with a wide range of television faults. Choose the problem that best matches what you are seeing, and we will help you understand the cause and the next step."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PROBLEMS.map((p) => (
            <ProblemCard key={p.id} problem={p} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Seeing a different problem?{' '}
          <Link to="/book-service" className="font-bold text-brand hover:underline">
            Describe it in the booking form
          </Link>
          .
        </p>
      </Section>

      <Section labelledBy="services-title" className="bg-navy-600">
        <SectionHeading
          id="services-title"
          title="Our Services"
          highlight="Services"
          text="Each TV technology fails in its own way. Explore the repair service that matches your TV."
          dark
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} dark />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/serives.html" iconRight="arrowRight">
            View All Services
          </ButtonLink>
        </div>
      </Section>

      <Section labelledBy="how-title" className="bg-surface">
        <SectionHeading
          id="how-title"
          title="How It Works"
          highlight="Works"
          text="A simple, transparent repair process. You stay informed at every step, and nothing is repaired without your approval."
        />
        <HowItWorks />
      </Section>

      <WhyChooseUs />

      <Gallery />

      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              id="faq-title"
              title="Frequently Asked Questions"
              highlight="Questions"
              text="Can’t find your answer? Our team is happy to help."
              align="left"
            />
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={LINKS.tel} variant="outline" icon="phone">
                {SITE.phoneDisplay}
              </ButtonLink>
              <ButtonLink href={whatsappLink('Hello Television Service Center, I have a question about TV repair: ')} variant="whatsapp" icon="whatsapp">
                Ask on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
