"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/lib/site";
import { serviceCategories, services } from "@/lib/services";

function desktopLinkClass(label: string) {
  const responsiveVisibility =
    label === "Blog" ? "hidden xl:inline-flex" : label === "Testimonials" ? "hidden 2xl:inline-flex" : "inline-flex";

  return `${responsiveVisibility} rounded-full px-3 py-2 text-sm font-bold text-[#f7f2ec] transition hover:bg-white/10 hover:text-[#ff4d5a] aria-[current=page]:bg-white/10 aria-[current=page]:text-white 2xl:px-3.5`;
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    setServicesOpen(false);
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    closeMenu();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  const desktopLinks = navLinks.filter((link) => link.label !== "Services" && link.label !== "Home");

  return (
    <header className="site-header sticky top-0 z-[80] border-b border-white/10 bg-[#080202]/95 text-[#f7f2ec] shadow-[0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-2xl">
      <nav className="container flex h-[64px] items-center gap-3 xl:h-[76px]" aria-label="Primary navigation">
        <Logo />

        <button
          type="button"
          className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/10 text-white shadow-sm transition hover:bg-white/15 xl:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="ml-auto hidden min-w-0 items-center gap-7 xl:flex">
          <form onSubmit={onSearch} className="group relative h-10 w-[52px] flex-none transition-all duration-300 focus-within:w-[180px]">
            <label className="sr-only" htmlFor="site-search">Search services</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/70" />
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search"
              className="h-10 w-full rounded-full border border-white/12 bg-white/[0.075] px-10 text-sm font-semibold text-white outline-none transition placeholder:text-transparent hover:border-white/25 hover:bg-white/10 focus:border-red-400/60 focus:bg-white/12 focus:placeholder:text-white/45"
            />
          </form>

          <div className="flex min-w-0 items-center gap-1 2xl:gap-2">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className="inline-flex rounded-full px-3 py-2 text-sm font-bold text-[#f7f2ec] transition hover:bg-white/10 hover:text-[#ff4d5a] aria-[current=page]:bg-white/10 aria-[current=page]:text-white 2xl:px-3.5">
            Home
            </Link>
            <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
              <Link
                href="/services"
                aria-current={pathname.startsWith("/services") ? "page" : undefined}
                className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-bold text-[#f7f2ec] transition hover:bg-white/10 hover:text-[#ff4d5a] aria-[current=page]:bg-white/10 aria-[current=page]:text-white 2xl:px-3.5"
                onFocus={() => setMegaOpen(true)}
              >
                Services <ChevronDown className="h-3.5 w-3.5 text-white/60" />
              </Link>
              <div className={`${megaOpen ? "grid" : "hidden"} w-[min(980px,92vw)] grid-cols-[260px_1fr] gap-5 rounded-dt border border-white/10 bg-zinc-950/95 p-5 text-white shadow-2xl backdrop-blur-xl xl:absolute xl:left-0 xl:top-11`}>
                <div className="rounded-dt border border-white/10 bg-[linear-gradient(145deg,rgba(229,9,20,0.18),rgba(255,255,255,0.045))] p-5">
                  <p className="eyebrow">{services.length} Services</p>
                  <h2 className="mt-3 text-2xl font-black">Enterprise services grouped for fast discovery.</h2>
                  <p className="body-copy mt-3 text-sm">Real pages, proof slots, FAQs, CTAs, and forms are ready for each service.</p>
                  <Link href="/services" className="mt-4 inline-flex text-sm font-bold text-red-300">Explore all services</Link>
                </div>
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
                  {serviceCategories.map((category) => (
                    <div key={category}>
                      <p className="mb-2 text-xs font-black uppercase tracking-wider text-red-300">{category}</p>
                      <div className="grid gap-1">
                        {services.filter((service) => service.category === category).map((service) => (
                          <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-dt px-2 py-1.5 text-xs font-semibold text-zinc-400 transition hover:bg-white/10 hover:text-white">
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {desktopLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={desktopLinkClass(link.label)}>
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/book-consultation" className="btn-primary shrink-0 whitespace-nowrap px-4 py-2 text-sm 2xl:px-5">Book Consultation</Link>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-menu-overlay ${open ? "mobile-menu-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <Logo />
            <button type="button" className="mobile-menu-close" onClick={closeMenu} aria-label="Close navigation menu">
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={onSearch} className="mobile-menu-search">
            <label className="sr-only" htmlFor="mobile-site-search">Search services</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              id="mobile-site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search services..."
            />
          </form>

          <div className="mobile-menu-links">
            <Link href="/" onClick={closeMenu}>Home</Link>
            <button type="button" onClick={() => setServicesOpen((value) => !value)} aria-expanded={servicesOpen} aria-controls="mobile-services-list">
              Services <ChevronDown className={`h-5 w-5 transition ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            <div id="mobile-services-list" className={`mobile-services ${servicesOpen ? "grid" : "hidden"}`}>
              {serviceCategories.map((category) => (
                <div key={category} className="mobile-service-group">
                  <p>{category}</p>
                  <div>
                    {services.filter((service) => service.category === category).map((service) => (
                      <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeMenu}>
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {desktopLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mobile-menu-cta">
            <Link href="/book-consultation" onClick={closeMenu}>Book Free Consultation</Link>
            <Link href="/portfolio" onClick={closeMenu}>Request Portfolio</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
