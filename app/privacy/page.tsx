import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy: what the contact form collects",
  description:
    "What IriFly Technologies collects through this website's contact form, why, how long we keep it and how to ask for deletion.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <section className="pt-8 pb-20 md:pt-12 lg:pb-32" aria-labelledby="privacy-title">
      <div className="container-site">
        <Breadcrumbs items={[{ href: "/privacy/", label: "Privacy" }]} />
        <h1 id="privacy-title" className="display-tight mt-10 text-4xl md:text-5xl">
          Privacy
        </h1>
        <Prose>
          <p>
            This page covers irifly.com. Irifly CRM at crm.irifly.com has its own terms and privacy policy. The
            website is run by {site.legalName}, {site.city}, {site.state}, India.
          </p>

          <h2>What we collect</h2>
          <p>Only what you type into the contact form:</p>
          <ul>
            <li>your name, work email and company</li>
            <li>your phone number, if you give it</li>
            <li>what you need, your budget if you give it, and your message</li>
          </ul>
          <p>
            To stop automated spam, the server also keeps a one-way hash of your IP address and the time you sent the
            form. It cannot be turned back into your address, and it is deleted after one hour.
          </p>
          <p>
            This site sets no cookies and loads no advertising or tracking scripts. Fonts and images come from this
            site, not from other companies.
          </p>

          <h2>Why we collect it</h2>
          <p>
            To reply to your enquiry and, if we work together, to prepare a scope and quote. We do not sell it, rent it
            or add you to a mailing list.
          </p>

          <h2>Who else sees it</h2>
          <p>
            Your message is delivered by email through our hosting provider, Hostinger, and is kept in our mailbox. If
            you contact us on WhatsApp, LinkedIn or Instagram, that company&apos;s own policy applies to the
            conversation.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for 12 months after our last contact, unless we start a project together. Project records are kept for as long as the contract and Indian tax law require.
          </p>

          <h2>Your rights</h2>
          <p>
            Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask us what we hold about you, ask us
            to correct it, ask us to delete it, and raise a grievance with us. If you are in the European Union or the
            United Kingdom, the GDPR gives you similar rights, plus the right to object and to complain to your data
            protection authority.
          </p>
          <p>
            To use any of these, write to <a href={`mailto:${site.email}`}>{site.email}</a>. We will reply within 30 days.
          </p>

          <h2>Changes</h2>
          <p>
            If this page changes, the date below changes with it. Last updated 9 December 2026.
          </p>
        </Prose>
      </div>
    </section>
  );
}
