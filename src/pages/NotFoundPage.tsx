import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ButtonLink, Container } from '../components/ui';
import { SERVICES } from '../data/services';
import { LINKS } from '../config/site';

export default function NotFoundPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand">
          <Icon name="monitorOff" size={30} />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-brand">Error 404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">This page has no signal</h1>
        <p className="mt-3 text-muted">The page you are looking for may have moved or no longer exists.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" icon="home">
            Go to homepage
          </ButtonLink>
          <ButtonLink href={LINKS.tel} variant="outline" icon="phone">
            Call us
          </ButtonLink>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link to={s.path} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold text-ink hover:border-brand/40 hover:text-brand">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
