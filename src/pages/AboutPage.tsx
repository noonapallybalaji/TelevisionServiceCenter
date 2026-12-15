import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ButtonLink, IconBadge, Picture, Section, SectionHeading } from '../components/ui';
import { CtaBanner, HowItWorks, PageHero } from '../components/blocks';
import { SERVICES } from '../data/services';
import { WHY_US } from '../data/content';
import { SITE } from '../config/site';

const PRINCIPLES = [
  {
    icon: 'search' as const,
    title: 'Understand before repairing',
    text: 'Every repair starts with listening to how the problem shows up and inspecting the TV to find the actual cause.',
  },
  {
    icon: 'receipt' as const,
    title: 'Estimates you can decide on',
    text: 'We explain the fault and the estimated cost in plain language. The decision to go ahead is always yours.',
  },
  {
    icon: 'message' as const,
    title: 'Honest advice',
    text: 'If a repair is not practical, for example because parts are unavailable or the cost is close to a new TV, we tell you.',
  },
  {
    icon: 'activity' as const,
    title: 'Careful workmanship',
    text: 'Modern TVs have thin panels and delicate connections. We handle them with care and test the TV after the repair.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        eyebrow="About us"
        title="TV repair with care, clarity and honest advice"
        text={`${SITE.name} provides repair services for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs in ${SITE.locality}, Telangana.`}
      />

      <Section labelledBy="who-title">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="who-title" eyebrow="Who we are" title="A Local TV Repair Service Focused on You" highlight="Focused on You" align="left" />
            <div className="space-y-4 text-base leading-relaxed text-[#444] md:text-lg">
              <p>
                A TV is often the centre of the home, so a fault can be frustrating. {SITE.name} helps households in and around{' '}
                {SITE.locality} understand what has gone wrong with their TV and get it working again where repair is possible.
              </p>
              <p>
                We work across a wide range of TV technologies, from older LCD and plasma sets to the latest Smart, Android, 4K, OLED and
                QLED models. Whatever the TV, our approach stays the same: diagnose carefully, explain clearly and repair only with your
                approval.
              </p>
              <p>
                Getting in touch is simple. Call or WhatsApp us on{' '}
                <a href={`tel:${SITE.phoneE164}`} className="font-bold text-brand hover:underline">
                  {SITE.phoneDisplay}
                </a>
                , email us, or{' '}
                <Link to="/book-service" className="font-bold text-brand hover:underline">
                  book a service online
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3 md:gap-4">
            <Picture
              image="technician-tv-panel-tall"
              sizes="(min-width: 1024px) 28vw, 60vw"
              className="col-span-3 block overflow-hidden rounded-lg"
              imgClassName="aspect-[3/4] h-full w-full object-cover"
            />
            <div className="col-span-2 grid gap-3 md:gap-4">
              <Picture
                image="repair-workstation"
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="block overflow-hidden rounded-lg"
                imgClassName="h-full w-full object-cover"
              />
              <Picture
                image="tv-mainboard-closeup"
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="block overflow-hidden rounded-lg"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="philosophy-title" className="bg-surface">
        <SectionHeading
          id="philosophy-title"
          eyebrow="Our service philosophy"
          title="Our Service Philosophy" highlight="Philosophy"
          text="Good repair work is about more than fixing a fault. It is about helping you make the right decision for your TV."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
              <IconBadge name={p.icon} />
              <h3 className="mt-4 text-lg font-extrabold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="process-title">
        <SectionHeading
          id="process-title"
          eyebrow="Our approach to TV repair"
          title="Our Approach to TV Repair" highlight="TV Repair"
          text="A clear process keeps you informed and in control at every stage."
        />
        <HowItWorks />
      </Section>

      <Section labelledBy="commit-title" className="bg-navy text-white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading
              id="commit-title"
              eyebrow="Customer focused"
              title="What You Can Expect From Us" highlight="Expect From Us"
              align="left"
              text="We aim to make TV repair straightforward and stress-free."
              dark
            />
            <ButtonLink href="/book-service" variant="light" icon="calendar">
              Book a Service
            </ButtonLink>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {WHY_US.map((w) => (
              <li key={w.title} className="flex gap-4">
                <IconBadge name={w.icon} tone="light" size="sm" />
                <div>
                  <h3 className="font-extrabold">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{w.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="types-title">
        <SectionHeading id="types-title" eyebrow="What we repair" title="TV Types We Work On" highlight="We Work On" />
        <ul className="flex flex-wrap justify-center gap-3">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link
                to={s.path}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-card transition hover:border-brand/40 hover:text-brand"
              >
                <Icon name={s.icon} size={16} className="text-brand" />
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
