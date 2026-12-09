import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-site">
        <h1 className="display-tight text-4xl md:text-5xl">This page isn&apos;t here.</h1>
        <p className="mt-6 text-lg">
          Try <Link href="/services/" className="link">our services</Link> or{" "}
          <Link href="/work/" className="link">our work</Link>.
        </p>
      </div>
    </section>
  );
}
