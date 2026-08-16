import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <main>
      <Header />
      <section className="flex min-h-[70vh] flex-col items-center justify-center border-b border-border bg-bg px-5 text-center">
        <span className="label text-accent">404</span>
        <h1 className="h-display mt-4 text-4xl text-text-primary sm:text-6xl">LOST THE SCOPE?</h1>
        <p className="mt-4 max-w-sm font-body text-base text-text-muted">
          Looks like this page went out of focus.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary">Back Home →</Button>
        </div>
        <p className="mt-8 font-body text-xs text-text-muted">
          Or try <Link href="/work" className="underline hover:text-accent">Work</Link>,{" "}
          <Link href="/services" className="underline hover:text-accent">Services</Link>, or{" "}
          <Link href="/store" className="underline hover:text-accent">Store</Link>.
        </p>
      </section>
      <Footer />
    </main>
  );
}
