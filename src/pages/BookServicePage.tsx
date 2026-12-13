import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Button, ButtonLink, Container, Notice } from '../components/ui';
import { Breadcrumbs, ContactOptions } from '../components/blocks';
import { Field, FormSection, describedBy } from '../components/form';
import { FORM_CONFIG, LINKS, SITE } from '../config/site';
import { TV_TYPE_OPTIONS } from '../data/services';
import { PROBLEM_OPTIONS } from '../data/content';
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES, isoDate, normaliseIndianMobile } from '../lib/validation';
import { submitToEndpoint } from '../lib/submitForm';
import { whatsappLink } from '../lib/whatsapp';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'handoff';

interface Values {
  name: string;
  phone: string;
  brand: string;
  model: string;
  tvType: string;
  problem: string;
  locality: string;
  address: string;
  date: string;
  description: string;
  consent: boolean;
}
type Errors = Partial<Record<keyof Values | 'photo', string>>;

const EMPTY: Values = {
  name: '',
  phone: '',
  brand: '',
  model: '',
  tvType: '',
  problem: '',
  locality: '',
  address: '',
  date: '',
  description: '',
  consent: false,
};

/** Suggestions only; customers may type any brand. */
const BRAND_SUGGESTIONS = ['Samsung', 'LG', 'Sony', 'Panasonic', 'Philips', 'TCL', 'Mi / Xiaomi', 'OnePlus', 'Vu', 'Hisense', 'Toshiba', 'Haier', 'Onida', 'Videocon', 'Micromax', 'Other'];

const FIELD_ORDER: (keyof Values | 'photo')[] = ['name', 'phone', 'brand', 'model', 'tvType', 'problem', 'locality', 'address', 'date', 'description', 'photo', 'consent'];

const labelFor = (opts: { value: string; label: string }[], v: string) => opts.find((o) => o.value === v)?.label ?? v;

function validatePhoto(photo: File | null): string | undefined {
  if (!photo) return undefined;
  // Some phones report HEIC files with an empty MIME type; fall back to the extension.
  const typeOk = ACCEPTED_IMAGE_TYPES.includes(photo.type) || (!photo.type && /\.(heic|heif)$/i.test(photo.name));
  if (!typeOk) return 'Please upload a JPG, PNG, WebP or HEIC image.';
  if (photo.size > MAX_UPLOAD_BYTES) return 'The image is larger than 5 MB. Please choose a smaller photo.';
  return undefined;
}

function validate(v: Values, photo: File | null): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!v.phone.trim()) e.phone = 'Please enter your mobile number.';
  else if (!normaliseIndianMobile(v.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';
  if (!v.brand.trim()) e.brand = 'Please enter your TV brand.';
  if (!v.tvType) e.tvType = 'Please select your TV type (choose "Not sure" if you don’t know).';
  if (!v.problem) e.problem = 'Please select the problem that best matches.';
  if (v.locality.trim().length < 2) e.locality = 'Please enter your locality or area.';
  if (v.address.trim().length < 10) e.address = 'Please enter your complete address (house number, street, landmark).';
  if (!v.date) e.date = 'Please choose a preferred date.';
  else if (v.date < isoDate(0)) e.date = 'The preferred date cannot be in the past.';
  else if (v.date > isoDate(90)) e.date = 'Please choose a date within the next 90 days.';
  const photoError = validatePhoto(photo);
  if (photoError) e.photo = photoError;
  if (!v.consent) e.consent = 'Please agree to the Privacy Policy so we can process your booking.';
  return e;
}

function formatDate(iso: string) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function buildWhatsappBooking(v: Values, hasPhoto: boolean): string {
  return [
    'Hello Television Service Center, I would like to book a TV repair.',
    '',
    `Name: ${v.name.trim()}`,
    `Mobile: ${normaliseIndianMobile(v.phone) ?? v.phone.trim()}`,
    `TV brand: ${v.brand.trim()}`,
    v.model.trim() ? `TV model: ${v.model.trim()}` : '',
    `TV type: ${labelFor(TV_TYPE_OPTIONS, v.tvType)}`,
    `Problem: ${labelFor(PROBLEM_OPTIONS, v.problem)}`,
    `Locality: ${v.locality.trim()}`,
    `Address: ${v.address.trim()}`,
    `Preferred date: ${formatDate(v.date)}`,
    v.description.trim() ? `Details: ${v.description.trim()}` : '',
    hasPhoto ? '(I will attach a photo of the problem in this chat.)' : '',
  ]
    .filter((l, i) => l !== '' || i === 1)
    .join('\n');
}

export default function BookServicePage() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const endpoint = FORM_CONFIG.bookingEndpoint;

  // Client-only setup (keeps prerendered HTML deterministic): date limits + prefill from ?type= & ?problem=
  useEffect(() => {
    setMinDate(isoDate(0));
    setMaxDate(isoDate(90));
    const type = params.get('type');
    const problem = params.get('problem');
    setValues((v) => ({
      ...v,
      tvType: type && TV_TYPE_OPTIONS.some((o) => o.value === type) ? type : v.tvType,
      problem: problem && PROBLEM_OPTIONS.some((o) => o.value === problem) ? problem : v.problem,
    }));
  }, [params]);

  useEffect(() => {
    if (!photo) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(photo);
    setPreview({ file: photo, url });
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  useEffect(() => {
    if (status === 'success' || status === 'handoff' || status === 'error') {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      statusRef.current?.focus();
    }
  }, [status]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setPhoto(file);
    setErrors((er) => ({ ...er, photo: validatePhoto(file) }));
  };

  const removePhoto = () => {
    setPhoto(null);
    setErrors((er) => ({ ...er, photo: undefined }));
    if (fileRef.current) fileRef.current.value = '';
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (status === 'submitting') return;
    const found = validate(values, photo);
    setErrors(found);
    const firstKey = FIELD_ORDER.find((k) => found[k]);
    if (firstKey) {
      document.getElementById(`bk-${firstKey}`)?.focus();
      return;
    }

    if (!endpoint) {
      // No booking service configured: open WhatsApp with the booking prefilled.
      window.open(whatsappLink(buildWhatsappBooking(values, Boolean(photo))), '_blank', 'noopener,noreferrer');
      setStatus('handoff');
      return;
    }

    setStatus('submitting');
    const data = new FormData();
    data.append('form', 'booking');
    data.append('_subject', `TV repair booking: ${values.name.trim()} (${labelFor(TV_TYPE_OPTIONS, values.tvType)})`);
    data.append('name', values.name.trim());
    data.append('mobile', normaliseIndianMobile(values.phone) ?? values.phone.trim());
    data.append('tv_brand', values.brand.trim());
    data.append('tv_model', values.model.trim());
    data.append('tv_type', labelFor(TV_TYPE_OPTIONS, values.tvType));
    data.append('tv_problem', labelFor(PROBLEM_OPTIONS, values.problem));
    data.append('locality', values.locality.trim());
    data.append('address', values.address.trim());
    data.append('preferred_date', values.date);
    data.append('description', values.description.trim());
    data.append('privacy_consent', 'yes');
    if (photo) data.append('photo', photo, photo.name);

    const result = await submitToEndpoint(endpoint, data);
    if (result.ok) {
      setStatus('success');
    } else {
      setServerMessage(result.message);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setValues(EMPTY);
    removePhoto();
    setErrors({});
    setStatus('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitting = status === 'submitting';

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="py-8 md:py-12">
          <Breadcrumbs dark={false} items={[{ label: 'Home', to: '/' }, { label: 'Book a Service' }]} />
          <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">Book a TV Repair Service</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Tell us about your TV and the problem. Our team will contact you to confirm the details and arrange the next step.
          </p>
        </Container>
      </section>

      <Container className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10 xl:grid-cols-[1fr_24rem]">
          <div>
            {/* Result states */}
            <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
              {status === 'success' && (
                <div className="mb-8 rounded-2xl border border-success/30 bg-success-50 p-6 md:p-8" role="status">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-success text-white">
                      <Icon name="check" size={26} />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold text-ink">Booking request received</h2>
                      <p className="mt-1.5 leading-relaxed text-[#3b4757]">
                        Thank you, {values.name.trim().split(' ')[0]}. Your request has been sent to our team. We will call you on{' '}
                        <strong>{normaliseIndianMobile(values.phone)}</strong> to confirm your appointment. Your preferred date (
                        {formatDate(values.date)}) is not confirmed until we speak with you.
                      </p>
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <Button variant="outline" onClick={resetForm}>
                          Make another booking
                        </Button>
                        <ButtonLink href="/" variant="navy">
                          Back to home
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {status === 'handoff' && (
                <div className="mb-8 rounded-2xl border border-brand-100 bg-brand-50 p-6 md:p-8" role="status">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-success text-white">
                      <Icon name="whatsapp" size={26} />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold text-ink">One last step: send your booking on WhatsApp</h2>
                      <p className="mt-1.5 leading-relaxed text-[#3b4757]">
                        We have opened WhatsApp with your booking details filled in. <strong>Your booking is only received once you press send</strong>{' '}
                        in WhatsApp.{photo ? ' Please attach your photo of the problem in the same chat.' : ''} If WhatsApp did not open, use
                        the button below or call us.
                      </p>
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <ButtonLink href={whatsappLink(buildWhatsappBooking(values, Boolean(photo)))} variant="whatsapp" icon="whatsapp">
                          Open WhatsApp again
                        </ButtonLink>
                        <ButtonLink href={LINKS.tel} variant="outline" icon="phone">
                          Call {SITE.phoneDisplay}
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {status === 'error' && (
                <div className="mb-8">
                  <Notice tone="warning" title="We couldn’t send your booking">
                    <p>{serverMessage} Your details are still in the form, so you can try again.</p>
                    <p className="mt-2">
                      Alternatively,{' '}
                      <a href={whatsappLink(buildWhatsappBooking(values, Boolean(photo)))} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                        send your booking on WhatsApp
                      </a>{' '}
                      or call{' '}
                      <a href={LINKS.tel} className="font-bold underline">
                        {SITE.phoneDisplay}
                      </a>
                      .
                    </p>
                  </Notice>
                </div>
              )}
            </div>

            {status !== 'success' && (
              <form
                noValidate
                onSubmit={onSubmit}
                aria-label="TV repair booking form"
                aria-busy={submitting}
                className="space-y-8 rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8"
              >
                <p className="text-sm text-muted">
                  Fields marked <span className="font-bold text-red-600">*</span> are required.
                </p>

                <FormSection step={1} title="Your details">
                  <Field id="bk-name" label="Customer name" required error={errors.name}>
                    <input id="bk-name" className="form-input" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} maxLength={80} required {...describedBy('bk-name', errors.name)} />
                  </Field>
                  <Field id="bk-phone" label="Mobile number" required error={errors.phone} hint="10-digit Indian mobile number. We’ll call you on this number.">
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[0.95rem] font-semibold text-muted">+91</span>
                      <input
                        id="bk-phone"
                        className="form-input pl-14"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="98765 43210"
                        value={values.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        maxLength={16}
                        required
                        {...describedBy('bk-phone', errors.phone, true)}
                      />
                    </div>
                  </Field>
                </FormSection>

                <FormSection step={2} title="TV details">
                  <Field id="bk-brand" label="TV brand" required error={errors.brand}>
                    <input id="bk-brand" className="form-input" list="brand-list" placeholder="Start typing your TV brand" autoComplete="off" value={values.brand} onChange={(e) => set('brand', e.target.value)} maxLength={60} required {...describedBy('bk-brand', errors.brand)} />
                    <datalist id="brand-list">
                      {BRAND_SUGGESTIONS.map((b) => (
                        <option key={b} value={b} />
                      ))}
                    </datalist>
                  </Field>
                  <Field id="bk-model" label="TV model" hint="Usually printed on a label at the back of the TV.">
                    <input id="bk-model" className="form-input" placeholder="e.g. 43-inch, model number" value={values.model} onChange={(e) => set('model', e.target.value)} maxLength={80} {...describedBy('bk-model', undefined, true)} />
                  </Field>
                  <Field id="bk-tvType" label="TV type" required error={errors.tvType}>
                    <select id="bk-tvType" className="form-input" value={values.tvType} onChange={(e) => set('tvType', e.target.value)} required {...describedBy('bk-tvType', errors.tvType)}>
                      <option value="" disabled>
                        Select TV type
                      </option>
                      {TV_TYPE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="bk-problem" label="TV problem" required error={errors.problem}>
                    <select id="bk-problem" className="form-input" value={values.problem} onChange={(e) => set('problem', e.target.value)} required {...describedBy('bk-problem', errors.problem)}>
                      <option value="" disabled>
                        Select the problem
                      </option>
                      {PROBLEM_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </FormSection>

                <FormSection step={3} title="Location & appointment">
                  <Field id="bk-locality" label="Locality" required error={errors.locality} hint="Your area or neighbourhood.">
                    <input id="bk-locality" className="form-input" autoComplete="address-level3" placeholder="e.g. Marredpally" value={values.locality} onChange={(e) => set('locality', e.target.value)} maxLength={80} required {...describedBy('bk-locality', errors.locality, true)} />
                  </Field>
                  <Field id="bk-date" label="Preferred appointment date" required error={errors.date} hint="Subject to availability. We’ll confirm the date with you.">
                    <input id="bk-date" className="form-input" type="date" min={minDate || undefined} max={maxDate || undefined} value={values.date} onChange={(e) => set('date', e.target.value)} required {...describedBy('bk-date', errors.date, true)} />
                  </Field>
                  <Field id="bk-address" label="Complete address" required error={errors.address} className="sm:col-span-2">
                    <textarea id="bk-address" className="form-input" rows={3} autoComplete="street-address" placeholder="House / flat number, street, landmark" value={values.address} onChange={(e) => set('address', e.target.value)} maxLength={300} required {...describedBy('bk-address', errors.address)} />
                  </Field>
                </FormSection>

                <FormSection step={4} title="Problem details">
                  <Field id="bk-description" label="Additional description" className="sm:col-span-2" hint="When did it start? Any sounds, lights or error messages?">
                    <textarea id="bk-description" className="form-input" rows={4} value={values.description} onChange={(e) => set('description', e.target.value)} maxLength={1500} {...describedBy('bk-description', undefined, true)} />
                  </Field>
                  <Field
                    id="bk-photo"
                    label="Upload TV problem image"
                    error={errors.photo}
                    className="sm:col-span-2"
                    hint={endpoint ? 'JPG, PNG, WebP or HEIC, up to 5 MB.' : 'JPG, PNG, WebP or HEIC, up to 5 MB. You’ll attach it in the WhatsApp chat when sending your booking.'}
                  >
                    {photo && !errors.photo ? (
                      <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-3">
                        {preview?.file === photo && <img src={preview.url} alt="Selected TV problem" className="h-16 w-16 rounded-lg object-cover" />}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-ink">{photo.name}</p>
                          <p className="text-xs text-muted">{(photo.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <button type="button" onClick={removePhoto} className="flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-red-600 hover:bg-red-50">
                          <Icon name="trash" size={16} /> Remove
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="bk-photo"
                        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition hover:border-brand hover:bg-brand-50/50 ${errors.photo ? 'border-red-400' : 'border-line'}`}
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand">
                          <Icon name="upload" size={20} />
                        </span>
                        <span className="text-sm font-bold text-ink">Tap to choose a photo</span>
                        <span className="text-xs text-muted">A clear photo of the screen or fault helps us</span>
                      </label>
                    )}
                    <input
                      ref={fileRef}
                      id="bk-photo"
                      type="file"
                      accept={ACCEPTED_IMAGE_TYPES.join(',')}
                      onChange={onPhoto}
                      className="sr-only"
                      {...describedBy('bk-photo', errors.photo, true)}
                    />
                  </Field>
                </FormSection>

                <div className="border-t border-line pt-6">
                  <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <input id="bk-consent" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} {...describedBy('bk-consent', errors.consent)} />
                    <span>
                      I agree that {SITE.name} may use the details and image I provide to contact me and handle my repair request, as described in
                      the{' '}
                      <Link to="/privacy.html" className="font-semibold text-brand hover:underline">
                        Privacy Policy
                      </Link>
                      . <span className="text-red-600" aria-hidden="true">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="bk-consent-error" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600" role="alert">
                      <Icon name="alert" size={16} /> {errors.consent}
                    </p>
                  )}
                </div>

                {Object.values(errors).some(Boolean) && (
                  <Notice tone="warning">Please correct the highlighted fields above and try again.</Notice>
                )}

                <div className="flex flex-col gap-3">
                  {endpoint ? (
                    <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto sm:self-start sm:px-10">
                      {submitting ? (
                        <>
                          <Icon name="spinner" size={18} /> Sending booking…
                        </>
                      ) : (
                        <>
                          <Icon name="calendar" size={18} /> Submit Booking Request
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button type="submit" size="lg" variant="whatsapp" className="w-full sm:w-auto sm:self-start sm:px-8">
                      <Icon name="whatsapp" size={18} /> Send Booking via WhatsApp
                    </Button>
                  )}
                  <p className="text-xs leading-relaxed text-muted">
                    {endpoint
                      ? 'Submitting a request does not confirm an appointment. Our team will contact you to confirm.'
                      : 'Your booking details will open in WhatsApp as a ready-to-send message to our team. Nothing is sent until you press send in WhatsApp. Submitting a request does not confirm an appointment.'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="Booking help">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-lg font-extrabold text-ink">Prefer to talk?</h2>
              <p className="mb-4 mt-1 text-sm text-muted">Call or message us directly to book.</p>
              <ContactOptions />
            </div>
            <div className="rounded-2xl bg-navy p-5 text-white">
              <h2 className="text-lg font-extrabold">What happens next?</h2>
              <ol className="mt-4 space-y-4">
                {[
                  ['Our team contacts you', 'We call to understand the problem and confirm the appointment.'],
                  ['Inspection & diagnosis', 'Your TV is checked to find the cause of the fault.'],
                  ['Estimate & approval', 'You get an estimate. Repair starts only if you agree.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-extrabold">{i + 1}</span>
                    <div>
                      <p className="font-bold">{t}</p>
                      <p className="text-sm text-white/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="flex gap-2 px-1 text-xs leading-relaxed text-muted">
              <Icon name="shieldInfo" size={16} className="mt-0.5 shrink-0" />
              <span>
                Your details are used only to respond to your repair request. See our{' '}
                <Link to="/privacy.html" className="font-semibold text-brand hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
