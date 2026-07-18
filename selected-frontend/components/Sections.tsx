import { ArrowRight, BarChart3, Bot, Image as ImageIcon, Layers3, MessageCircle, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HoverLift, Reveal } from "@/components/Motion";
import { LeadForm } from "@/components/LeadForm";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ServiceProofGallery } from "@/components/BrandWorldSections";
import { SliderStyleAgencyHero } from "@/components/hero/SliderStyleAgencyHero";
import { BrandPathTimeline as MotionBrandPathTimeline } from "@/components/motion/BrandPathTimeline";
import { ProofWallParallax } from "@/components/motion/ProofWallParallax";
import { ServiceLayerParallax } from "@/components/motion/ServiceLayerParallax";
import { StudioDigitalSplitParallax } from "@/components/motion/StudioDigitalSplitParallax";
import { blogPosts, caseStudies, portfolioItems, testimonials } from "@/lib/content";
import { Service, serviceCategories, services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="section container grid min-h-[calc(100dvh-78px)] items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
      <Reveal>
        <p className="eyebrow">AI Agency • Branding • Web • Marketing • Studios</p>
        <h1 className="display mt-4">Build a brand people <span className="gradient-text">notice, trust, and remember.</span></h1>
        <p className="body-copy mt-6 max-w-2xl text-lg">Digital Terrene creates enterprise-grade websites, brand identities, campaigns, videos, apps, software, and studio content systems for companies ready to look sharper and grow faster.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="btn-primary" href="/book-consultation">Book Free Consultation <ArrowRight className="h-4 w-4" /></Link>
          <Link className="btn-secondary" href="/services">Explore Services</Link>
        </div>
        <div className="mt-7 flex flex-wrap gap-2 text-sm font-bold text-zinc-300">
          {["AI-enhanced execution", "30 service routes", "Portfolio-ready pages", "Database-backed forms"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-2">{item}</span>)}
        </div>
      </Reveal>
      <Reveal className="glass min-h-[460px] overflow-hidden p-5">
        <div className="flex gap-2"><span className="h-3 w-3 rounded-full bg-red-500" /><span className="h-3 w-3 rounded-full bg-white/20" /><span className="h-3 w-3 rounded-full bg-white/20" /></div>
        <div className="relative grid min-h-[390px] place-items-center">
          <div className="absolute inset-10 rounded-full border border-red-400/30 shadow-glow" />
          <div className="absolute left-6 top-16 glass px-4 py-3"><p className="text-xs text-zinc-400">Campaign Score</p><strong className="text-3xl">94%</strong></div>
          <div className="grid h-40 w-40 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_20%,#ffd2d6,#e50914_45%,#240004)] text-4xl font-black shadow-glow">AI</div>
          {["SEO", "Ads", "Web", "Video"].map((item, index) => (
            <span key={item} className="absolute grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-white/10 text-sm font-black" style={{ transform: `translate(${index % 2 ? 155 : -145}px, ${index < 2 ? -112 : 118}px)` }}>{item}</span>
          ))}
          <div className="absolute bottom-4 left-4 right-4 flex h-24 items-end gap-3 rounded-dt border border-white/10 bg-white/10 p-4">
            {[35, 62, 44, 76, 88].map((height) => <span key={height} className="flex-1 rounded-t-full bg-gradient-to-t from-red-700 to-red-300" style={{ height: `${height}%` }} />)}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ServiceTicker() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-white/10 bg-white/5 py-4">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-10 whitespace-nowrap text-sm font-black uppercase tracking-wider text-zinc-400">
        {[...services, ...services].map((service, index) => <span key={`${service.slug}-${index}`}>{service.title}</span>)}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="headline mt-3">{title}</h2>
      {copy ? <p className="body-copy mt-4">{copy}</p> : null}
    </Reveal>
  );
}

export function ServicesGrid({ limit }: { limit?: number }) {
  const visible = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {visible.map((service, index) => (
        <HoverLift key={service.slug} className="h-full">
          <Link href={`/services/${service.slug}`} className="glass block h-full p-5">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded-dt bg-red-500/15 text-red-200"><Layers3 className="h-5 w-5" /></span>
            <p className="text-xs font-black uppercase tracking-wider text-red-300">{String(index + 1).padStart(2, "0")} • {service.category}</p>
            <h3 className="mt-3 text-xl font-black">{service.title}</h3>
            <p className="body-copy mt-3 text-sm">{service.shortDescription}</p>
          </Link>
        </HoverLift>
      ))}
    </div>
  );
}

export function MissionGrid() {
  return (
    <section className="section container">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Mission", "Make premium digital growth accessible through creative strategy, AI tools, and conversion-focused execution."],
          ["Vision", "Become a trusted creative technology partner for companies that want modern branding and measurable growth."],
          ["Values", "Clarity, creativity, speed, transparency, innovation, and brand-first thinking."],
          ["Goals", "Build memorable brands, launch high-quality assets, increase leads, and simplify marketing operations."]
        ].map(([title, copy], index) => (
          <Reveal key={title} className="glass p-6">
            <p className="text-sm font-black text-red-300">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 text-2xl font-black">{title}</h3>
            <p className="body-copy mt-3 text-sm">{copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PreviewSections() {
  return (
    <>
      <section className="section container">
        <SectionHeading eyebrow="Selected Work" title="Real work across websites, campaigns, logos, and brand systems." copy="A look at campaign strategy, website experiences, logo systems, collaterals, and performance-led digital marketing." />
        <div className="grid gap-4 md:grid-cols-3">
          {portfolioItems.slice(0, 3).map((item) => (
            <Link key={item.slug} href={`/portfolio/${item.slug}`} className="glass p-5">
              <div className="grid aspect-video place-items-center rounded-dt border border-white/20 bg-white/5"><ImageIcon className="h-9 w-9 text-red-300" /></div>
              <h3 className="mt-5 text-xl font-black">{item.title}</h3>
              <p className="body-copy mt-2 text-sm">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="Case Studies" title="Campaigns built for awareness, leads, sales, and engagement." />
        <div className="grid gap-4 md:grid-cols-3">
          {caseStudies.map((study) => (
            <Link key={study.slug} href={`/case-studies/${study.slug}`} className="glass p-6">
              <BarChart3 className="h-8 w-8 text-red-300" />
              <h3 className="mt-5 text-xl font-black">{study.title}</h3>
              <p className="body-copy mt-3 text-sm">{study.result}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function TestimonialsBlock() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="Testimonials" title="Client trust should be visible everywhere." />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Reveal key={testimonial.name} className="glass p-6">
            <p className="text-lg leading-8 text-zinc-100">&ldquo;{testimonial.quote}&rdquo;</p>
            <h3 className="mt-6 font-black">{testimonial.name}</h3>
            <p className="text-sm text-red-300">{testimonial.role}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function BlogPreview() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="Blog" title="Education that supports search visibility and sales." />
      <div className="grid gap-4 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="glass p-6">
            <p className="eyebrow">{post.category}</p>
            <h3 className="mt-4 text-xl font-black">{post.title}</h3>
            <p className="body-copy mt-3 text-sm">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

const socialProofCards = [
  {
    label: "LinkedIn",
    title: "Brand, AI, and growth updates",
    text: "Follow Digital Terrene for campaign thinking, portfolio updates, and digital growth insights.",
    cta: "Follow on LinkedIn",
    href: siteConfig.linkedIn,
    external: true,
    Icon: Sparkles
  },
  {
    label: "Case Studies",
    title: "Campaign proof",
    text: "See real campaign work including IFFCO, iSEED, Amrapali Jewels, and SHRM.",
    cta: "View Case Studies",
    href: "/case-studies",
    Icon: BarChart3
  },
  {
    label: "Portfolio",
    title: "Websites, logos, and collaterals",
    text: "Explore website systems, logo designs, campaign creatives, and collateral samples.",
    cta: "View Portfolio",
    href: "/portfolio",
    Icon: ImageIcon
  },
  {
    label: "Contact",
    title: "Start a project",
    text: "Tell us what you want to build, promote, automate, or launch.",
    cta: "Book Consultation",
    href: "/book-consultation",
    Icon: MessageCircle
  }
];

const socialProofSignals = [
  "IFFCO, iSEED, SHRM",
  "Websites, logos, collateral",
  "Brand, AI, growth notes"
];

export function SocialProofNewsletter() {
  return (
    <section id="social-proof" className="section social-proof-section">
      <div className="container social-proof-grid">
        <div className="social-proof-copy">
          <p className="eyebrow">Social Proof</p>
          <h2 className="headline mt-3">Follow the work behind the brand systems.</h2>
          <p className="body-copy mt-4">
            Explore Digital Terrene&apos;s campaigns, portfolio drops, creative experiments, website builds, studio work, and digital growth insights across our social channels.
          </p>
          <div className="social-proof-newsletter">
            <NewsletterForm />
            <p>No spam. Only useful updates on branding, websites, campaigns, AI, and growth systems.</p>
          </div>
          <div className="social-proof-signals" aria-label="Digital Terrene proof signals">
            {socialProofSignals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </div>
        <div className="social-proof-panel" aria-label="Digital Terrene social proof links">
          {socialProofCards.map(({ label, title, text, cta, href, external, Icon }) => {
            const content = (
              <>
                <div className="social-proof-card-top">
                  <span className="social-proof-icon"><Icon className="h-5 w-5" /></span>
                  <p>{label}</p>
                </div>
                <h3>{title}</h3>
                <span>{text}</span>
                <strong>{cta} <ArrowRight className="h-4 w-4" /></strong>
              </>
            );

            return external ? (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="social-proof-card">
                {content}
              </a>
            ) : (
              <Link key={label} href={href} className="social-proof-card">
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BrandFirstPositioning() {
  return (
    <section className="section container brand-first-section">
      <div className="brand-first-grid">
        <Reveal>
          <p className="eyebrow">Brand-first execution</p>
          <h2 className="headline mt-3">Not random services. One connected brand system.</h2>
        </Reveal>
        <Reveal>
          <p className="body-copy text-lg">
            Your website, logo, ads, videos, SEO, software, and studio content should not feel scattered. Digital Terrene builds every layer to work together, so your brand looks sharper everywhere customers find you.
          </p>
          <div className="brand-first-points">
            {[
              ["01", "Strong identity"],
              ["02", "Clear customer journey"],
              ["03", "Growth-ready execution"]
            ].map(([index, title]) => (
              <div key={title}>
                <span>{index}</span>
                <strong>{title}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BeforeAfterSection() {
  const before = ["random Instagram posts", "weak logo", "no website", "disconnected ads", "no portfolio", "no clear customer journey"];
  const after = ["premium website", "strong identity", "campaign system", "proof-driven portfolio", "content and video assets", "measurable digital growth"];

  return (
    <section className="section before-after-section">
      <div className="container">
        <Reveal className="mb-10 max-w-4xl">
          <p className="eyebrow">Before / After</p>
          <h2 className="headline mt-3">From scattered presence to a brand people trust.</h2>
        </Reveal>
        <div className="before-after-grid">
          <Reveal className="before-after-panel before-panel">
            <p className="eyebrow">Before</p>
            <h3>Scattered presence</h3>
            <div>
              {before.map((item) => <span key={item}>{item}</span>)}
            </div>
          </Reveal>
          <Reveal className="before-after-panel after-panel">
            <p className="eyebrow">After</p>
            <h3>Connected brand system</h3>
            <div>
              {after.map((item) => <span key={item}>{item}</span>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ResultsCounters() {
  const counters = [
    { value: "30", label: "Services" },
    { value: "360\u00b0", label: "Brand Execution" },
    { value: "1", label: "Connected Creative Team" }
  ];

  return (
    <section className="section container results-counter-section">
      <div className="results-counter-grid">
        {counters.map(({ value, label }) => (
          <Reveal key={label} className="results-counter-card">
            <strong data-count-to={value.replace(/[^\d.]/g, "")} data-count-suffix={value.replace(/[\d.]/g, "")}>{value}</strong>
            <span>{label}</span>
          </Reveal>
        ))}
        <Reveal className="results-counter-card results-counter-card-ecosystem">
          <strong>Web + Marketing + Studio + Software</strong>
          <span>One ecosystem</span>
        </Reveal>
      </div>
    </section>
  );
}
export function ContactCTA({ serviceSlug }: { serviceSlug?: string }) {
  return (
    <section className="section container">
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">CTA</p>
          <h2 className="headline mt-3">Ready to create your brand identity?</h2>
          <p className="body-copy mt-5">Tell us what you need: website, video, app, marketing, studio, presentation, or a complete brand growth package.</p>
          <div className="mt-6 grid gap-3 text-sm text-zinc-300">
            <a href={siteConfig.emailHref} className="hover:text-white">{siteConfig.email}</a>
            <a href={siteConfig.phoneHref} className="hover:text-white">{siteConfig.phone}</a>
            <a href={siteConfig.whatsAppHref} className="hover:text-white" target="_blank" rel="noreferrer">WhatsApp: {siteConfig.phone}</a>
            <a href={siteConfig.linkedIn} className="hover:text-white" target="_blank" rel="noreferrer">LinkedIn: digital-terrene-b724232b3</a>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="btn-secondary" href="/book-consultation">Book Free Consultation</Link>
            <Link className="btn-secondary" href="/portfolio">View Portfolio</Link>
          </div>
        </Reveal>
        <LeadForm serviceSlug={serviceSlug} source={serviceSlug ? "service-page" : "site-cta"} label="Request Callback" />
      </div>
    </section>
  );
}

export function ServicePage({ service }: { service: Service }) {
  const related = services.filter((item) => service.relatedServiceSlugs.includes(item.slug));
  return (
    <>
      <section className="section container service-detail-hero grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_460px] xl:gap-16">
        <Reveal>
          <p className="eyebrow">{service.category}</p>
          <h1 className="display mt-4">{service.title}</h1>
          <p className="body-copy mt-6 max-w-3xl text-lg">{service.shortDescription}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-consultation" className="btn-primary">Book Free Consultation</Link>
            <Link href="/portfolio" className="btn-secondary">Request Portfolio</Link>
          </div>
          {service.image ? (
            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30 shadow-[0_28px_90px_rgba(0,0,0,0.34)] sm:rounded-[1.75rem]">
              <Image
                src={service.image}
                alt={`${service.title} service banner by Digital Terrene`}
                width={1400}
                height={700}
                priority
                sizes="(min-width: 1280px) calc(100vw - 560px), (min-width: 1024px) calc(100vw - 500px), calc(100vw - 32px)"
                className="aspect-[16/10] h-auto w-full object-cover sm:aspect-[16/9] lg:aspect-[16/8]"
              />
            </div>
          ) : null}
        </Reveal>
        <aside className="glass p-5">
          <p className="eyebrow">Contact Form</p>
          <h2 className="mt-3 text-2xl font-black">Start with {service.title}</h2>
          <LeadForm serviceSlug={service.slug} source="service-page" label="Send Service Enquiry" />
        </aside>
      </section>
      <section className="section container grid gap-4 lg:grid-cols-3">
        {[
          ["Overview", service.longDescription],
          ["What We Deliver", service.deliverables.join(", ")],
          ["Benefits", service.benefits.join(", ")]
        ].map(([title, copy]) => (
          <Reveal key={title} className="glass p-6">
            <h2 className="text-2xl font-black">{title}</h2>
            <p className="body-copy mt-4 text-sm">{copy}</p>
          </Reveal>
        ))}
      </section>
      <section className="section container grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Process" title="A clear path from idea to launch." />
          <div className="grid gap-3">
            {service.process.map((step, index) => <div key={step} className="glass p-4"><strong className="text-red-300">{String(index + 1).padStart(2, "0")}</strong><span className="ml-3 font-bold">{step}</span></div>)}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Industries" title="Built for service-led and growth-focused businesses." />
          <div className="flex flex-wrap gap-2">{service.industries.map((industry) => <span key={industry} className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-zinc-300">{industry}</span>)}</div>
        </div>
      </section>
      <ServiceProofGallery service={service} />
      <section className="section container">
          <SectionHeading eyebrow="Ways to Work" title="Start focused or build a complete growth package." copy="Use this area to compare starter, growth, and scale engagement paths with timelines and deliverable levels." />
        <div className="grid gap-4 md:grid-cols-3">
          {["Launch", "Growth", "Scale"].map((name) => (
            <div key={name} className="glass p-6">
              <p className="eyebrow">{name}</p>
              <h3 className="mt-3 text-2xl font-black">{service.title}</h3>
              <p className="body-copy mt-3 text-sm">A clear engagement path for scope, timeline, project evidence, and next steps.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section container grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="FAQs" title={`${service.title} questions`} />
          <div className="grid gap-3">
            {service.faqs.map((faq) => <details key={faq.question} className="glass p-5"><summary className="cursor-pointer font-black">{faq.question}</summary><p className="body-copy mt-3 text-sm">{faq.answer}</p></details>)}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Related Services" title="Build a complete package." />
          <div className="grid gap-3">{related.map((item) => <Link key={item.slug} href={`/services/${item.slug}`} className="glass p-5 font-black hover:bg-white/10">{item.title}</Link>)}</div>
        </div>
      </section>
      <ContactCTA serviceSlug={service.slug} />
    </>
  );
}

export function HomeSections() {
  return (
    <>
      <SliderStyleAgencyHero />
      <BrandFirstPositioning />
      <ProofWallParallax />
      <ServiceLayerParallax />
      <BeforeAfterSection />
      <MotionBrandPathTimeline />
      <StudioDigitalSplitParallax />
      <ResultsCounters />
      <TestimonialsBlock />
      <BlogPreview />
      <SocialProofNewsletter />
      <ContactCTA />
    </>
  );
}
