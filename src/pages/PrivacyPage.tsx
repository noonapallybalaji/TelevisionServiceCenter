import { Link } from 'react-router-dom';
import { LegalLayout, type LegalSection } from '../components/LegalLayout';
import { LINKS, SITE } from '../config/site';

const sections: LegalSection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    body: (
      <p>
        {SITE.name} (“we”, “us”, “our”) respects your privacy. This policy explains what personal information we collect when you use our
        website or contact us about a repair, how we use it, and the choices you have.
      </p>
    ),
  },
  {
    id: 'collect',
    title: 'Information we collect',
    body: (
      <>
        <h3>Enquiry and booking information</h3>
        <p>When you submit our booking or contact form, or contact us by phone, WhatsApp or email, we may collect:</p>
        <ul>
          <li>Your name and mobile number</li>
          <li>Your email address (if provided)</li>
          <li>Your locality and complete address</li>
          <li>TV details such as brand, model, type and the problem you describe</li>
          <li>Your preferred appointment date and any additional description</li>
        </ul>
        <h3>Images you upload</h3>
        <p>
          If you choose to upload or send a photo of your TV problem, we receive that image. Please avoid including people, documents or other
          personal items in the photo.
        </p>
        <h3>Technical information</h3>
        <p>
          Like most websites, our hosting provider may automatically log basic technical information such as your IP address, browser type and
          pages visited, for security and to keep the website working.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use your information',
    body: (
      <ul>
        <li>To respond to your enquiry and contact you about your repair request</li>
        <li>To arrange, confirm or reschedule appointments</li>
        <li>To understand your TV problem and prepare for diagnosis</li>
        <li>To carry out the repair and keep a record of the service provided</li>
        <li>To send you promotional messages, only if you have agreed to receive them</li>
      </ul>
    ),
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    body: (
      <>
        <p>We use a small number of third-party services to run this website and communicate with you:</p>
        <ul>
          <li>
            <strong>Form handling:</strong> When you submit a form on our website, your details may be processed by an external form service
            that delivers them to us.
          </li>
          <li>
            <strong>WhatsApp:</strong> If you contact us through WhatsApp, your messages are handled by WhatsApp under its own privacy policy.
          </li>
          <li>
            <strong>Website hosting:</strong> Our website host may process technical information as described above.
          </li>
        </ul>
        <p>We may also share information where required by law or to respond to valid legal requests. We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    body: (
      <p>
        We keep enquiry and booking information only for as long as needed to handle your request, provide the repair and maintain reasonable
        service records, or as required by law. You can ask us to delete your information at any time (see “Your rights” below).
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Protecting your information',
    body: (
      <p>
        We take reasonable steps to protect the information you share with us and limit access to people who need it to handle your request.
        However, no method of transmitting or storing information online is completely secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>You can contact us to:</p>
        <ul>
          <li>Ask what personal information we hold about you</li>
          <li>Correct inaccurate information</li>
          <li>Ask us to delete your information</li>
          <li>Opt out of any promotional messages</li>
          <li>Withdraw consent you have previously given</li>
        </ul>
        <p>To make a request, use the contact details in the “Contact us” section below.</p>
      </>
    ),
  },
  {
    id: 'links',
    title: 'Links to other websites',
    body: <p>Our website may link to other websites, such as WhatsApp. We are not responsible for the privacy practices of those websites.</p>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: <p>We may update this policy from time to time. Any changes will be published on this page with an updated date.</p>,
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <>
        <p>If you have any questions about this policy or your personal information, contact us:</p>
        <ul>
          <li>
            Phone / WhatsApp: <a href={LINKS.tel}>{SITE.phoneDisplay}</a>
          </li>
          <li>
            Email: <a href={LINKS.mail}>{SITE.email}</a>
          </li>
          <li>
            Location: {SITE.locality}, {SITE.region}, {SITE.country}
          </li>
        </ul>
        <p>
          See also our <Link to="/terms.html">Terms and Conditions</Link>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      crumb="Privacy Policy"
      intro="How we collect, use and protect the information you share with us."
      updated="December 2026"
      sections={sections}
    />
  );
}
