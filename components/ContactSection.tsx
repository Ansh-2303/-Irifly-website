import { ContactForm } from "./ContactForm";
import { site, whatsappHref } from "@/lib/site";

// The closing call to action on every page that needs one: the only centred heading on the site.
export function ContactSection({ service, asPageTitle = false }: { service?: string; asPageTitle?: boolean }) {
  const Heading = asPageTitle ? "h1" : "h2";
  return (
      <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <Heading id="contact-title" className="display-tight text-4xl md:text-5xl">
            Tell us what you&apos;re building
          </Heading>
          <p className="mt-5 text-lg">
           We reply within one working day.
          </p>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <ContactForm defaultService={service} />
          </div>
          <address className="not-italic lg:col-span-4 lg:col-start-9">
            <dl className="border-b border-line">
              <ContactRow label="Email">
                <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
              </ContactRow>
              <ContactRow label="Phone">
                <a className="link tabular" href={site.phoneHref}>{site.phoneDisplay}</a>
              </ContactRow>
              <ContactRow label="WhatsApp">
                <a className="link" href={whatsappHref}>Open a chat with us</a>
              </ContactRow>
              <ContactRow label="Office">
                {site.address ?? <>{site.city}, {site.state}, India</>}
              </ContactRow>
              {site.hours && <ContactRow label="Hours">{site.hours}</ContactRow>}
              <ContactRow label="Outside India">
                We overlap with UK mornings and US East Coast evenings.
              </ContactRow>
            </dl>
          </address>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-5">
      <dt className="font-medium text-ink">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
