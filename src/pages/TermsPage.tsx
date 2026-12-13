import { Link } from 'react-router-dom';
import { ConfirmNote, LegalLayout, type LegalSection } from '../components/LegalLayout';
import { LINKS, SITE } from '../config/site';

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Service agreement',
    body: (
      <>
        <p>
          These Terms and Conditions apply to TV repair services provided by {SITE.name} (“we”, “us”, “our”). By booking a service, whether
          online, by phone, by WhatsApp or in person, you agree to these terms.
        </p>
        <p>
          Our services include the inspection, diagnosis, repair and maintenance of televisions, including LED, LCD, Smart, Android, 4K, OLED,
          QLED and Plasma TVs.
        </p>
      </>
    ),
  },
  {
    id: 'bookings',
    title: 'Bookings and appointments',
    body: (
      <>
        <p>
          A booking request submitted through our website or WhatsApp is a request only. An appointment is confirmed only when our team
          contacts you and agrees a date and time with you.
        </p>
        <p>Preferred dates are subject to availability. We will let you know if we need to reschedule.</p>
      </>
    ),
  },
  {
    id: 'estimates',
    title: 'Diagnosis, estimates and charges',
    body: (
      <>
        <ul>
          <li>After inspecting your TV, we explain the fault and provide an estimate for the repair.</li>
          <li>Estimates are based on the diagnosis at that time. If additional faults are found during the repair, we will inform you.</li>
          <li>Any additional work or charges will be explained and must be approved by you before work continues.</li>
          <li>Repair work begins only after you approve the estimate.</li>
        </ul>
        <ConfirmNote>
          Whether diagnosis or inspection is free or chargeable, and any visit charges, have not been published. Please ask our team about
          applicable charges before booking.
        </ConfirmNote>
      </>
    ),
  },
  {
    id: 'warranty',
    title: 'Repair warranty',
    body: (
      <>
        <p>Where a warranty applies to a repair, the following general conditions apply:</p>
        <ul>
          <li>The warranty covers only the specific repair carried out and the parts replaced during that repair.</li>
          <li>It does not cover physical damage, liquid damage, power surges or faults unrelated to the original repair.</li>
          <li>The warranty may be void if the TV is misused, or opened or repaired by anyone else after our repair.</li>
        </ul>
        <ConfirmNote>
          The warranty period for repairs depends on the type of repair and parts used and has not been published. Please ask our team to
          confirm the warranty that applies to your repair before you approve the work.
        </ConfirmNote>
      </>
    ),
  },
  {
    id: 'payment',
    title: 'Payment terms',
    body: (
      <>
        <ul>
          <li>Full payment is due when the repair is completed, unless agreed otherwise in advance.</li>
          <li>We may retain the repaired TV until payment for the agreed work has been made.</li>
        </ul>
        <ConfirmNote>Accepted payment methods have not been published. Please confirm available payment options with our team.</ConfirmNote>
      </>
    ),
  },
  {
    id: 'responsibilities',
    title: 'Customer responsibilities',
    body: (
      <ul>
        <li>Please provide accurate contact details, address and information about the TV and its problem.</li>
        <li>
          Smart and Android TVs may lose apps, accounts and settings during some repairs or software recovery. Please note any important
          settings and sign-in details beforehand. We are not responsible for loss of data, apps or settings.
        </li>
        <li>Please tell us about any existing damage, previous repairs or known issues before the repair begins.</li>
        <li>Please ensure safe access to the TV and a power supply for any agreed on-site inspection.</li>
      </ul>
    ),
  },
  {
    id: 'parts',
    title: 'Parts and components',
    body: (
      <ul>
        <li>Replacement parts may be original, OEM or good-quality compatible alternatives, depending on availability for your model. We will tell you which type of part will be used.</li>
        <li>For some models, especially older or discontinued ones, parts may be unavailable. We will inform you if this is the case.</li>
        <li>Replaced parts become our property unless you ask to keep them before the repair.</li>
      </ul>
    ),
  },
  {
    id: 'cancellations',
    title: 'Cancellations and refunds',
    body: (
      <ul>
        <li>You may cancel a booking at any time before repair work begins.</li>
        <li>If you cancel after work has started, charges may apply for the work already carried out and any parts ordered for you.</li>
        <li>Completed services are not refundable. Issues with a repair are handled according to the applicable warranty terms.</li>
      </ul>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        We take reasonable care when handling and repairing your TV. Our liability in connection with a repair is limited to the amount paid
        for that repair, except where the law does not allow such a limitation.
      </p>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: (
      <p>
        We use your personal information only to provide and manage our services. We do not sell your information. For full details, please
        read our <Link to="/privacy.html">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: <p>We may update these terms from time to time. The version published on this page applies to bookings made after the update.</p>,
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        For questions about these terms, contact {SITE.name} by phone or WhatsApp on <a href={LINKS.tel}>{SITE.phoneDisplay}</a> or by email
        at <a href={LINKS.mail}>{SITE.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      crumb="Terms and Conditions"
      intro={`Please read these terms carefully before booking a repair with ${SITE.name}.`}
      updated="December 2026"
      sections={sections}
    />
  );
}
