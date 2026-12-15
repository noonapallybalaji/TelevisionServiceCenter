import { Icon } from '../components/Icon';
import { ButtonLink, Container, IconBadge, Section, SectionHeading } from '../components/ui';
import { CtaBanner, FaqAccordion, HowItWorks, PageHero, ServiceCard } from '../components/blocks';
import { SERVICE_BY_ID, type Service } from '../data/services';
import { LINKS } from '../config/site';
import { serviceWhatsappMessage, whatsappLink } from '../lib/whatsapp';

export default function ServicePage({ service }: { service: Service }) {
  const waMessage = serviceWhatsappMessage(service.name);
  const bookHref = `/book-service?type=${service.id}`;
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/serives.html' }, { label: service.name }]}
        eyebrow={service.name}
        title={service.heroTitle}
        text={service.heroText}
        image={service.image}
        imageAlt={service.imageAlt}
        actions={
          <>
            <ButtonLink href={bookHref} size="lg" icon="calendar">
              Book a Service
            </ButtonLink>
            <ButtonLink href={LINKS.tel} size="lg" variant="ghostLight" icon="phone">
              Call Now
            </ButtonLink>
            <ButtonLink href={whatsappLink(waMessage)} size="lg" variant="whatsapp" icon="whatsapp">
              WhatsApp
            </ButtonLink>
          </>
        }
      />

      {/* Introduction */}
      <Section labelledBy="intro-title">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <h2 id="intro-title" className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
              About {service.shortName} repair
            </h2>
            {service.intro.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-base leading-relaxed text-[#444] md:text-lg">
                {p}
              </p>
            ))}
          </div>
          <aside className="h-fit rounded-lg border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-extrabold text-ink">
              <Icon name="info" size={18} className="text-brand" />
              Before you contact us
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.processNote}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              {['TV brand and model number', 'What the problem looks like', 'When the problem started', 'A photo, if possible'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" size={16} className="text-success" />
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* Common problems */}
      <Section labelledBy="problems-title" className="bg-surface">
        <SectionHeading
          id="problems-title"
          eyebrow="Common problems"
          title={`Common ${service.shortName} Problems`}
          highlight="Problems"
          text="These are some of the issues customers commonly describe. If your problem is not listed, contact us anyway."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.problems.map((p) => (
            <li key={p.title} className="flex gap-4 rounded-lg border border-line bg-white p-5 shadow-card">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                <Icon name="alert" size={18} />
              </span>
              <div>
                <h3 className="font-extrabold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Repair categories */}
      <Section labelledBy="repairs-title">
        <SectionHeading
          id="repairs-title"
          eyebrow="Possible repairs"
          title="What a Repair May Involve"
          highlight="May Involve"
          text="The exact repair depends on the diagnosis. These are the areas we typically inspect and work on."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {service.repairs.map((r) => (
            <li key={r.title} className="flex gap-4 rounded-lg border border-line bg-white p-5 shadow-card">
              <IconBadge name="wrench" size="sm" />
              <div>
                <h3 className="font-extrabold text-ink">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{r.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section labelledBy="process-title" className="bg-surface">
        <SectionHeading
          id="process-title"
          eyebrow="Repair process"
          title={`How Your ${service.shortName} Repair Works`}
          highlight="Repair Works"
          text="Clear steps from your first message to a tested TV."
        />
        <HowItWorks />
      </Section>

      {/* FAQs */}
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading id="faq-title" eyebrow="FAQs" title={`${service.shortName} Repair Questions`} highlight="Questions" align="left" />
            <div className="rounded-lg bg-navy p-6 text-white">
              <h3 className="text-lg font-extrabold">Ready to book?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Share your TV details online and our team will contact you to arrange the next step.
              </p>
              <ButtonLink href={bookHref} className="mt-5 w-full" icon="calendar">
                Book {service.name}
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion items={service.faqs} />
        </div>
      </Section>

      {/* Related */}
      <section aria-labelledby="related-title" className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <SectionHeading id="related-title" eyebrow="Related services" title="Other TV Repair Services" highlight="Repair Services" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {service.related.map((id) => (
              <ServiceCard key={id} service={SERVICE_BY_ID[id]} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner title={`Need ${service.name}?`} waMessage={waMessage} />
    </>
  );
}
