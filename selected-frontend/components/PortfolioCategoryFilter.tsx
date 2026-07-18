"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { PortfolioItem } from "@/lib/content";

const ALL_WORK = "All Work";

type PortfolioCategoryFilterValue = string;

export function PortfolioCategoryFilter({
  categories,
  items
}: {
  categories: string[];
  items: PortfolioItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategoryFilterValue>(ALL_WORK);
  const reducedMotion = useReducedMotion();
  const filterOptions = useMemo(() => [ALL_WORK, ...categories], [categories]);
  const visibleItems = useMemo(
    () => selectedCategory === ALL_WORK ? items : items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory]
  );

  return (
    <div className="portfolio-filter-block">
      <div className="portfolio-filter-bar" aria-label="Filter portfolio work by category">
        {filterOptions.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              className="portfolio-filter-button"
              data-active={active ? "true" : "false"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {visibleItems.length ? (
        <motion.div
          key={selectedCategory}
          className="portfolio-work-grid"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          {visibleItems.map((item) => (
            <Link key={item.slug} href={`/portfolio/${item.slug}`} className="portfolio-work-card">
              <div className="portfolio-work-media">
                <Image src={item.image} alt={`${item.title} portfolio visual by Digital Terrene`} fill sizes="(min-width: 1280px) 620px, (min-width: 900px) 48vw, 92vw" className="object-contain" />
              </div>
              <p>{item.category}</p>
              <h2>{item.title}</h2>
              <p className="portfolio-work-copy">{item.description}</p>
              <div className="portfolio-work-meta">
                {item.highlights.slice(0, 3).map((highlight) => <span key={highlight}>{highlight}</span>)}
              </div>
              <span className="portfolio-work-link">View Work</span>
            </Link>
          ))}
        </motion.div>
      ) : (
        <div className="portfolio-filter-empty" role="status">
          No work found in this category.
        </div>
      )}
    </div>
  );
}
