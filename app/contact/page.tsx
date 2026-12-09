import { pageMeta } from "@/lib/meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Photo } from "@/components/Photo";

export const metadata = pageMeta({
  title: "Contact: tell us what you're building",
  description:
    "Write to us, call or WhatsApp. IriFly Technologies, Vadodara, India. We work with clients in India, the UK and the US.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <div className="container-site pt-8 md:pt-12">
        <Breadcrumbs items={[{ href: "/contact/", label: "Contact" }]} />
      </div>
      <ContactSection asPageTitle />
      <div className="container-site pb-20 lg:pb-32">
        <Photo
          name="contact-city"
          alt="A city at dusk seen from a high floor, the streets lit under a deep blue sky"
          sizes="(min-width: 1304px) 1240px, calc(100vw - 4rem)"
        />
      </div>
    </>
  );
}
