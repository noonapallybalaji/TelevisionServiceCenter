import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Button, ButtonLink, IconBadge, Notice, Section } from '../components/ui';
import { CtaBanner, ContactOptions, PageHero } from '../components/blocks';
import { Field, describedBy } from '../components/form';
import { FORM_CONFIG, LINKS, SITE } from '../config/site';
import { isValidEmail, normaliseIndianMobile } from '../lib/validation';
import { submitToEndpoint } from '../lib/submitForm';
import { whatsappLink } from '../lib/whatsapp';

type Status = 'idle' | 'submitting' | 'success' | 'error';
interface Values {
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
}
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', phone: '', email: '', message: '', consent: false };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!v.phone.trim()) e.phone = 'Please enter your mobile number.';
  else if (!normaliseIndianMobile(v.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.';
  if (v.email.trim() && !isValidEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  if (!v.consent) e.consent = 'Please agree to the Privacy Policy so we can respond to your enquiry.';
  return e;
}

function buildWhatsappMessage(v: Values): string {
  return [
    'Hello Television Service Center, I have an enquiry.',
    `Name: ${v.name.trim()}`,
    `Mobile: ${normaliseIndianMobile(v.phone) ?? v.phone}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : '',
    `Message: ${v.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const endpoint = FORM_CONFIG.contactEndpoint;

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (!endpoint) {
      // No form service configured: hand off to WhatsApp (nothing is claimed as sent).
      window.open(whatsappLink(buildWhatsappMessage(values)), '_blank', 'noopener,noreferrer');
      return;
    }
    setStatus('submitting');
    const data = new FormData();
    data.append('form', 'contact');
    data.append('_subject', `Website enquiry from ${values.name.trim()}`);
    data.append('name', values.name.trim());
    data.append('mobile', normaliseIndianMobile(values.phone) ?? values.phone);
    if (values.email.trim()) data.append('email', values.email.trim());
    data.append('message', values.message.trim());
    data.append('privacy_consent', 'yes');
    const result = await submitToEndpoint(endpoint, data);
    if (result.ok) {
      setStatus('success');
      setValues(EMPTY);
    } else {
      setStatus('error');
      setServerMessage(result.message);
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-success/30 bg-success-50 p-6 text-center md:p-8" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success text-white">
          <Icon name="check" size={28} />
        </span>
        <h3 className="mt-4 text-xl font-extrabold text-ink">Message received</h3>
        <p className="mt-2 text-muted">Thank you. Our team will get back to you on the number you provided.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="contact-form-note">
      <Field id="contact-name" label="Your name" required error={errors.name}>
        <input
          id="contact-name"
          className="form-input"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          required
          {...describedBy('contact-name', errors.name)}
        />
      </Field>
      <Field id="contact-phone" label="Mobile number" required error={errors.phone}>
        <input
          id="contact-phone"
          className="form-input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          value={values.phone}
          onChange={(e) => set('phone', e.target.value)}
          required
          {...describedBy('contact-phone', errors.phone)}
        />
      </Field>
      <Field id="contact-email" label="Email" error={errors.email} className="sm:col-span-2">
        <input
          id="contact-email"
          className="form-input"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => set('email', e.target.value)}
          {...describedBy('contact-email', errors.email)}
        />
      </Field>
      <Field id="contact-message" label="How can we help?" required error={errors.message} className="sm:col-span-2">
        <textarea
          id="contact-message"
          className="form-input min-h-[8rem]"
          rows={5}
          placeholder="Tell us your TV brand, model and what is happening."
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          required
          maxLength={2000}
          {...describedBy('contact-message', errors.message)}
        />
      </Field>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            id="contact-consent"
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line accent-brand"
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            {...describedBy('contact-consent', errors.consent)}
          />
          <span>
            I agree that {SITE.name} may use these details to respond to my enquiry, as described in the{' '}
            <Link to="/privacy.html" className="font-semibold text-brand hover:underline">
              Privacy Policy
            </Link>
            . <span className="text-red-600" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="contact-consent-error" className="mt-1.5 text-sm font-medium text-red-600" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div className="sm:col-span-2">
          <Notice tone="warning" title="Your message could not be sent">
            {serverMessage} You can also reach us directly by{' '}
            <a href={LINKS.tel} className="font-bold underline">
              phone
            </a>{' '}
            or{' '}
            <a href={whatsappLink(buildWhatsappMessage(values))} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              WhatsApp
            </a>
            .
          </Notice>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2">
        {endpoint ? (
          <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto sm:self-start">
            {status === 'submitting' ? (
              <>
                <Icon name="spinner" size={18} /> Sending…
              </>
            ) : (
              <>
                <Icon name="mail" size={18} /> Send Message
              </>
            )}
          </Button>
        ) : (
          <Button type="submit" size="lg" variant="whatsapp" className="w-full sm:w-auto sm:self-start">
            <Icon name="whatsapp" size={18} /> Send via WhatsApp
          </Button>
        )}
        <p id="contact-form-note" className="text-xs leading-relaxed text-muted">
          {endpoint
            ? 'Fields marked * are required.'
            : 'Fields marked * are required. Your message will open in WhatsApp, ready to send. Nothing is sent until you press send in WhatsApp.'}
        </p>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        eyebrow="Contact us"
        title="Get in touch with our team"
        text="Call, WhatsApp or email us about your TV problem, or send an enquiry using the form below."
      />

      <Section labelledBy="contact-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h2 id="contact-title" className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Contact details
            </h2>
            <p className="mt-2 text-muted">The quickest way to reach us is by phone or WhatsApp.</p>
            <div className="mt-6">
              <ContactOptions />
            </div>
            <ul className="mt-3 space-y-3">
              <li className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <IconBadge name="mapPin" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted">Location</span>
                  <span className="block font-bold text-ink">
                    {SITE.locality}, {SITE.region}, {SITE.country}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <IconBadge name="clock" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted">Availability</span>
                  <span className="block font-bold text-ink">Enquiries accepted {SITE.advertisedAvailability}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    You can contact us at any time. Appointment dates and times depend on availability and are confirmed by our team
                    when they get back to you.
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-card md:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">Send us a message</h2>
            <p className="mb-6 mt-2 text-muted">
              Want to book a repair?{' '}
              <Link to="/book-service" className="font-bold text-brand hover:underline">
                Use the booking form
              </Link>{' '}
              to share full TV details.
            </p>
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section className="bg-surface !py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-ink md:text-2xl">Prefer to chat on WhatsApp?</h2>
            <p className="mt-1 text-muted">Send us a message with your TV brand, model and a photo of the problem.</p>
          </div>
          <ButtonLink href={whatsappLink()} variant="whatsapp" size="lg" icon="whatsapp">
            Start WhatsApp Chat
          </ButtonLink>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
