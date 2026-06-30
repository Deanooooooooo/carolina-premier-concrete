"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import {
  ArrowUpRight,
  BadgeCheck,
  Facebook,
  Hammer,
  Instagram,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  SquareStack,
  TimerReset,
  Wrench,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const assets = (name: string) => `${basePath}/assets/${name}`;

const businessName = "Carolina Premier Concrete";
const phoneDisplay = "919-902-8184";
const phoneHref = "tel:+19199028184";
const smsHref = "sms:+19199028184";
const fallbackEmail = "enquiries@siteforge.local";
const facebookUrl = "https://www.facebook.com/profile.php?id=61580131324832";
const instagramUrl = "https://www.instagram.com/carolinapremierconcrete/";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Carolina%20Premier%20Concrete%20Wendell%20NC";
const mapEmbedUrl = "https://maps.google.com/maps?ll=35.78099,-78.36972&z=10&t=m&hl=en&output=embed";

const services = [
  {
    icon: Hammer,
    title: "Driveways",
    body: "Fresh concrete driveways planned for clean edges, proper access, practical drainage and a finish built for daily use.",
  },
  {
    icon: Sparkles,
    title: "Patios and stamped concrete",
    body: "Outdoor slabs and decorative stamped finishes for patios, seating areas and back garden spaces.",
  },
  {
    icon: Ruler,
    title: "Sidewalks and walkways",
    body: "Front walks, side paths and concrete routes shaped around safe access, tidy lines and a durable surface.",
  },
  {
    icon: SquareStack,
    title: "Foundations and slabs",
    body: "Concrete slabs and foundation enquiries for sheds, additions, pads and practical building projects.",
  },
  {
    icon: Wrench,
    title: "Concrete repairs",
    body: "Repair enquiries for cracked, uneven or tired concrete where a cleaner, safer finish is needed.",
  },
];

const proofPoints = [
  "Concrete work for Wendell, Raleigh and surrounding areas within roughly 40 miles.",
  "Clear call and text route for free-estimate enquiries at 919-902-8184.",
  "Useful for driveways, patios, sidewalks, foundations, repairs and stamped concrete projects.",
  "Project details help the team understand size, access, surface condition, finish style and timing before follow-up.",
];

const gallery = [
  {
    src: "carolina-hero-driveway.png",
    title: "Driveway concrete",
    body: "A clean driveway and walkway setup for homes that need stronger everyday access.",
    alt: "Fresh residential concrete driveway and walkway service visual",
    label: "Driveway enquiry",
  },
  {
    src: "carolina-gallery-stamped-patio.png",
    title: "Stamped patio finishes",
    body: "Decorative concrete texture for outdoor spaces that need more than a plain slab.",
    alt: "Stamped concrete patio service visual",
    label: "Stamped concrete",
  },
  {
    src: "carolina-gallery-pour.png",
    title: "New pours and slabs",
    body: "Formed and finished concrete for driveways, pads, additions and practical projects.",
    alt: "Concrete crew finishing a residential driveway slab",
    label: "New pour",
  },
  {
    src: "carolina-gallery-sidewalk.png",
    title: "Walkways and repairs",
    body: "Tidy concrete routes and repair work for safer, cleaner movement around the property.",
    alt: "Finished concrete sidewalk and walkway repair service visual",
    label: "Walkway repair",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Page() {
  const main = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -72]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState("Driveway");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.02, smoothWheel: true, syncTouch: false });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 74%" },
      });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".gallery-track", {
          x: () => {
            const stage = document.querySelector(".gallery-stage") as HTMLElement | null;
            const track = document.querySelector(".gallery-track") as HTMLElement | null;
            if (!stage || !track) return 0;
            return -(track.scrollWidth - stage.clientWidth + 32);
          },
          ease: "none",
          scrollTrigger: { trigger: "#work", start: "top top", end: "+=760", scrub: 0.28, pin: true, invalidateOnRefresh: true },
        });
      });
    }, main);
    return () => ctx.revert();
  }, []);

  const subject = encodeURIComponent(`Concrete estimate enquiry for Carolina Premier Concrete from ${name || "website visitor"}`);
  const body = encodeURIComponent(
    `Hi Carolina Premier Concrete,\n\nName: ${name}\nContact: ${contact}\nArea: ${area}\nProject type: ${service}\nDetails: ${details}\n\nPlease contact me about this concrete estimate.`
  );
  const mailHref = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
  const textHref = `${smsHref}?&body=${body}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ConcreteContractor",
    name: businessName,
    image: `${basePath}/assets/carolina-logo.jpg`,
    telephone: "+19199028184",
    url: "https://deanooooooooo.github.io/carolina-premier-concrete/",
    sameAs: [facebookUrl, instagramUrl],
    areaServed: ["Wendell", "Raleigh", "North Carolina"],
    address: { "@type": "PostalAddress", addressLocality: "Wendell", addressRegion: "NC", addressCountry: "US" },
    description: "Concrete estimates around Wendell and Raleigh, including driveways, patios, sidewalks, foundations, repairs and stamped concrete.",
  };

  return (
    <main ref={main} className="min-h-screen overflow-hidden bg-[#f1eee7] text-[#171411]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090909] text-white shadow-[0_12px_44px_rgba(9,9,9,0.36)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#d81f27]/50 bg-black shadow-[0_12px_34px_rgba(0,0,0,0.30)]">
              <Image src={assets("carolina-logo.jpg")} alt="Carolina Premier Concrete logo" fill sizes="56px" className="object-cover" priority />
            </span>
            <span>
              <span className="block text-lg font-black leading-tight">{businessName}</span>
              <span className="block text-sm font-semibold text-white/68">Wendell and Raleigh concrete</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-base font-black lg:flex">
            <a className="transition hover:text-[#ff3a42]" href="#services">Services</a>
            <a className="transition hover:text-[#ff3a42]" href="#work">Work</a>
            <a className="transition hover:text-[#ff3a42]" href="#proof">Why CPC</a>
            <a className="transition hover:text-[#ff3a42]" href="#contact">Contact</a>
          </nav>
          <a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#d81f27] px-4 py-3 text-base font-black text-white transition hover:bg-white hover:text-[#111]">
            <Phone size={18} />
            <span className="hidden sm:inline">{phoneDisplay}</span>
          </a>
        </div>
      </header>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-[#090909] px-4 pb-14 pt-28 text-white sm:px-8">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={assets("carolina-hero-driveway.png")} alt="Fresh concrete driveway and walkway in a North Carolina residential setting" fill sizes="100vw" priority className="object-cover opacity-88" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,9,9,0.98)_0%,rgba(9,9,9,0.80)_43%,rgba(9,9,9,0.26)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090909] to-transparent" />
        </motion.div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.96fr_0.84fr]">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d81f27]/45 bg-[#d81f27]/16 px-4 py-2 text-sm font-black text-[#ff9aa0]">
              <ShieldCheck size={18} /> Built strong. Built to last.
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.02] sm:text-6xl lg:text-[4.55rem]">
              Concrete driveways, patios and slabs around Wendell and Raleigh.
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-white/78 sm:text-xl">
              Carolina Premier Concrete handles driveways, patios, sidewalks, foundations, repairs and stamped concrete across Raleigh and the surrounding 40-mile area.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={phoneHref} className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-[#d81f27] px-6 py-4 text-base font-black text-white transition hover:bg-white hover:text-[#111]">
                <Phone size={20} /> Call {phoneDisplay}
              </a>
              <a href={textHref} className="inline-flex min-h-14 items-center gap-2 rounded-xl border border-white/18 bg-white/10 px-6 py-4 text-base font-black text-white transition hover:bg-white hover:text-[#111]">
                <MessageSquareText size={20} /> Text for estimate
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="w-full max-w-xl rounded-2xl border border-white/16 bg-white/[0.11] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.50)] backdrop-blur-2xl sm:p-6" onSubmit={(event) => event.preventDefault()}>
              <p className="text-sm font-black uppercase text-[#ff9aa0]">Free estimate enquiry</p>
              <h2 className="mt-2 text-3xl font-black leading-tight text-white">Tell Carolina Premier about the job.</h2>
              <div className="mt-5 grid gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#171411]" placeholder="Name" />
                <input value={contact} onChange={(e) => setContact(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#171411]" placeholder="Phone or email" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <select value={service} onChange={(e) => setService(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#171411]">
                    <option>Driveway</option>
                    <option>Patio</option>
                    <option>Sidewalk / walkway</option>
                    <option>Foundation / slab</option>
                    <option>Concrete repair</option>
                    <option>Stamped concrete</option>
                  </select>
                  <input value={area} onChange={(e) => setArea(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#171411]" placeholder="Town / ZIP" />
                </div>
                <textarea value={details} onChange={(e) => setDetails(e.target.value)} className="min-h-28 rounded-xl bg-white/94 px-4 py-3 font-semibold text-[#171411]" placeholder="Approx size, surface condition, access, finish style and ideal timing..." />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href={mailHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#d81f27] px-5 text-base font-black text-white transition hover:bg-white hover:text-[#111]">
                  <Mail size={20} /> Send enquiry
                </a>
                <a href={textHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/16 px-5 text-base font-black text-white transition hover:bg-white hover:text-[#111]">
                  <MessageSquareText size={19} /> Text details
                </a>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-white/64">Share the job type, size, location and timing so the team can follow up properly.</p>
            </form>
          </Reveal>
        </div>
      </section>

      <section id="services" className="px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase text-[#b3161d]">Services</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">Concrete work for the places homeowners and businesses use every day.</h2>
          </Reveal>
          <div className="services-grid mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {services.map((item) => (
              <article key={item.title} className="service-card rounded-2xl border border-[#171411]/10 bg-white p-6 shadow-[0_18px_60px_rgba(23,20,17,0.08)]">
                <item.icon className="mb-7 text-[#d81f27]" size={34} />
                <h3 className="text-2xl font-black leading-tight">{item.title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#605a52]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 bg-[#090909] py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-[#ff3a42]">Concrete finishes</p>
            <h2 className="max-w-4xl text-4xl font-black leading-none sm:text-6xl">See the kind of concrete project you can ask about.</h2>
          </Reveal>
        </div>
        <div className="gallery-stage mt-12 w-screen overflow-x-auto overflow-y-hidden md:overflow-hidden">
          <div className="gallery-track flex w-max snap-x snap-mandatory gap-4 px-4 sm:px-8 md:pr-28">
            {gallery.map((item) => (
              <figure key={item.src} className="relative h-[500px] w-[86vw] max-w-[790px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] shadow-[0_24px_90px_rgba(0,0,0,0.34)] sm:h-[540px]">
                <Image src={assets(item.src)} alt={item.alt} fill sizes="(min-width: 1024px) 790px, 86vw" className="object-cover transition duration-700 hover:scale-[1.035]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/62 to-transparent p-5 sm:p-8">
                  <h3 className="text-2xl font-black leading-tight sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-base font-semibold leading-7 text-white/78">{item.body}</p>
                  <span className="mt-5 inline-flex rounded-full border border-white/16 bg-white/10 px-3 py-1 text-xs font-black uppercase text-[#ffb3b7]">{item.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1fr]">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-[#b3161d]">Why Carolina Premier</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">A clearer start for concrete work that needs to last.</h2>
          </Reveal>
          <div className="grid gap-4">
            {proofPoints.map((point) => (
              <Reveal key={point}>
                <div className="flex gap-4 rounded-2xl border border-[#171411]/10 bg-[#f1eee7] p-5">
                  <BadgeCheck className="mt-1 shrink-0 text-[#d81f27]" />
                  <p className="text-base font-bold leading-7 text-[#504a43]">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f1eee7] px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          {[
            ["1", "Send the project basics", "Share the concrete type, approximate size, current surface, access and the town or ZIP."],
            ["2", "Talk through the estimate", "The team can follow up on finish, drainage, forms, timing and any prep needed before the pour."],
            ["3", "Plan a stronger finish", "Good concrete starts with clear scope, clean prep and a finish that fits how the space will be used."],
          ].map(([step, title, body]) => (
            <Reveal key={step}>
              <article className="h-full rounded-2xl border border-[#171411]/10 bg-white p-6 shadow-[0_18px_60px_rgba(23,20,17,0.08)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#171411] text-lg font-black text-[#ff3a42]">{step}</span>
                <h3 className="mt-6 text-2xl font-black leading-tight">{title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#605a52]">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-[#171411]/10 bg-[#f8f6f0] shadow-[0_24px_90px_rgba(23,20,17,0.12)] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="p-6 sm:p-9 lg:p-12">
            <p className="mb-3 text-sm font-black uppercase text-[#b3161d]">Contact</p>
            <h2 className="text-4xl font-black leading-none sm:text-5xl">Ask Carolina Premier for a concrete estimate.</h2>
            <p className="mt-5 max-w-xl text-base font-semibold leading-7 text-[#605a52]">
              Call, text or send the project details for concrete work around Wendell, Raleigh and the surrounding service area.
            </p>
            <div className="mt-8 grid gap-4">
              <a href={phoneHref} className="flex items-center gap-4 rounded-xl bg-[#171411] p-4 text-white transition hover:-translate-y-1 hover:bg-[#d81f27] hover:shadow-[0_14px_34px_rgba(23,20,17,0.20)]">
                <Phone className="text-[#ff3a42]" />
                <span className="font-black">{phoneDisplay}</span>
              </a>
              <a href={textHref} className="flex items-center gap-4 rounded-xl bg-white p-4 transition hover:-translate-y-1 hover:bg-[#fff0f0] hover:shadow-[0_14px_34px_rgba(23,20,17,0.10)]">
                <MessageSquareText className="text-[#d81f27]" />
                <span className="font-black">Text a concrete enquiry</span>
              </a>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-white p-4 transition hover:-translate-y-1 hover:bg-[#fff0f0] hover:shadow-[0_14px_34px_rgba(23,20,17,0.10)]">
                <Facebook className="text-[#d81f27]" />
                <span className="font-black">Facebook profile</span>
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-white p-4 transition hover:-translate-y-1 hover:bg-[#fff0f0] hover:shadow-[0_14px_34px_rgba(23,20,17,0.10)]">
                <Instagram className="text-[#d81f27]" />
                <span className="font-black">Instagram profile</span>
              </a>
            </div>
          </div>
          <iframe title="Carolina Premier Concrete Wendell and Raleigh service area map" src={mapEmbedUrl} width="100%" height="520" loading="lazy" className="h-[420px] w-full border-0 lg:h-full" />
        </div>
      </section>

      <footer className="bg-[#090909] px-4 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#d81f27]/50 bg-black">
              <Image src={assets("carolina-logo.jpg")} alt="Carolina Premier Concrete logo" fill sizes="56px" className="object-cover" />
            </span>
            <div>
              <p className="text-xl font-black">{businessName}</p>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/60">
                Concrete estimates for driveways, patios, sidewalks, foundations, repairs and stamped concrete around Wendell and Raleigh.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              [phoneHref, "Call Carolina Premier Concrete", Phone],
              [textHref, "Text Carolina Premier Concrete", MessageSquareText],
              [facebookUrl, "Carolina Premier Concrete on Facebook", Facebook],
              [instagramUrl, "Carolina Premier Concrete on Instagram", Instagram],
              [mapsUrl, "Carolina Premier Concrete map search", MapPin],
              ["#top", "Back to top", TimerReset],
            ].map(([href, label, Icon]) => (
              <a key={label as string} href={href as string} target={(href as string).startsWith("http") ? "_blank" : undefined} rel={(href as string).startsWith("http") ? "noreferrer" : undefined} aria-label={label as string} className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 transition hover:-translate-y-1 hover:border-[#ff3a42]/70 hover:bg-[#d81f27] hover:text-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
