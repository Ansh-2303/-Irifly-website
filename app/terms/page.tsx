import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of use for this website",
  description:
    "The terms for using irifly.com, the website of IriFly Technologies.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <section className="pt-8 pb-20 md:pt-12 lg:pb-32" aria-labelledby="terms-title">
      <div className="container-site">
        <Breadcrumbs items={[{ href: "/terms/", label: "Terms" }]} />
        <h1 id="terms-title" className="display-tight mt-10 text-4xl md:text-5xl">
          Terms of use
        </h1>
        <Prose>
          <p>
            These terms cover irifly.com, run by {site.legalName}, {site.city}, India. Irifly CRM at crm.irifly.com has
            its own terms, which apply when you sign up for it. Work we do for a client is covered by the written scope
            and contract for that project, not by this page.
          </p>

          <h2>Using this site</h2>
          <p>
            You can read, share and link to any page. Please don&apos;t copy the text, images or design to present
            them as your own, or try to disrupt the site or the contact form.
          </p>

          <h2>What is on it</h2>
          <p>
            We keep the information here accurate, but it is a description of what we do, not an offer. Prices for
            Irifly CRM are set on crm.irifly.com, and the price on that page is the one that applies.
          </p>

          <h2>Links</h2>
          <p>We link to other sites, such as WhatsApp and LinkedIn. We are not responsible for what they publish.</p>

          <h2>Liability</h2>
          <p>
            The site is provided as it is. To the extent the law allows, we are not liable for losses that come from
            using it.
          </p>

          <h2>Law</h2>
          <p>
            These terms are governed by the laws of India, and the courts at Vadodara, Gujarat have
            jurisdiction.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>. Last updated{" "}
            9 December 2026.
          </p>
        </Prose>
      </div>
    </section>
  );
}
