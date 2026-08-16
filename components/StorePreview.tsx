import { storeItems } from "@/content/site";
import StoreCatalogue from "./StoreCatalogue";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

export default function StorePreview() {
  const featured = storeItems.slice(0, 3);
  return (
    <section className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Savor Scope Store" title="Tools, technology and creative solutions." />
          <Button href="/store" variant="link" className="shrink-0">Browse the store</Button>
        </div>
        <div className="mt-12">
          <StoreCatalogue items={featured} />
        </div>
      </div>
    </section>
  );
}
