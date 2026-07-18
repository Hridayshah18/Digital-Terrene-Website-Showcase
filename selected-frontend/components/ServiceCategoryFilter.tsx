"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers3 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Service, ServiceCategoryName } from "@/lib/services";

const ALL_SERVICES = "All Services";

type CategoryFilter = ServiceCategoryName | typeof ALL_SERVICES;

export function ServiceCategoryFilter({
  categories,
  services
}: {
  categories: ServiceCategoryName[];
  services: Service[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(ALL_SERVICES);
  const reducedMotion = useReducedMotion();
  const filterOptions = useMemo<CategoryFilter[]>(() => [ALL_SERVICES, ...categories], [categories]);
  const visibleServices = useMemo(
    () => selectedCategory === ALL_SERVICES ? services : services.filter((service) => service.category === selectedCategory),
    [selectedCategory, services]
  );

  return (
    <div className="service-filter-block">
      <div className="service-filter-bar" aria-label="Filter services by category">
        {filterOptions.map((category) => {
          const active = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              className="service-filter-button"
              data-active={active ? "true" : "false"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {visibleServices.length ? (
        <motion.div
          key={selectedCategory}
          className="service-filter-grid"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          {visibleServices.map((service, index) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="service-filter-card">
              <span className="service-filter-icon"><Layers3 className="h-5 w-5" /></span>
              <p>{String(index + 1).padStart(2, "0")} &bull; {service.category}</p>
              <h3>{service.title}</h3>
              <span>{service.shortDescription}</span>
            </Link>
          ))}
        </motion.div>
      ) : (
        <div className="service-filter-empty" role="status">
          No services found in this category.
        </div>
      )}
    </div>
  );
}
