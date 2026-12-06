import { services } from "@/config/services";
import { ServiceCard } from "./ServiceCard";
import { SectionHeading } from "./SectionHeading";

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section aria-labelledby="services-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      {showHeading && (
        <SectionHeading
          id="services-heading"
          title="Our Services"
          subtitle="Reliable locksmith, handyman and decorative lighting services for your home, business, and special occasions."
        />
      )}
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
        {services.map((s, i) => (
          <li key={s.id} className={i === services.length - 1 && services.length % 2 ? "col-span-2 sm:col-span-1" : undefined}>
            <ServiceCard service={s} />
          </li>
        ))}
      </ul>
    </section>
  );
}
