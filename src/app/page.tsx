"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, ChevronRight, Clock3, Factory, Facebook, Instagram, Leaf, MapPin, Menu, MessageCircle, Music2, Phone, Send, Sprout, Twitter, UsersRound, X } from "lucide-react";
import { site, products, galleryItems } from "@/content/site";
import { motionConfig } from "@/lib/motion";
import { media } from "@/content/media";
import { contactSchema, quoteSchema } from "@/lib/schemas";

const nav = ["Home", "About", "Produce", "Growing", "Gallery", "Training", "Contact"];
const subscribeClientReady = () => () => {};
const getClientReady = () => true;
const getServerNotReady = () => false;
const idFor = (s: string) => ({ Home: "home", Produce: "products", Growing: "from-seed-to-delivery" }[s] || s.toLowerCase().replaceAll(" ", "-"));
const farmPhotos = ["/images/tomato-grower.webp", "/images/greenhouse-youth-learning.webp", "/images/greenhouse-seedling-training.webp", "/images/greenhouse-grower.webp", "/images/their-own-photo.png", "/images/their-own-photo-2.png", "/images/cucumber.jpg", "/images/bell-peppers.jpg"];
const productPhotos: Record<string, string> = { Tomatoes: farmPhotos[0], Cucumbers: "/images/cucumber.jpg", "Bell peppers": "/images/bell-peppers.jpg" };

function ContactForm({ type = "contact", product = "" }: { type?: "contact" | "quote"; product?: string }) {
  const [started] = useState(() => Date.now());
  const [state, setState] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const { register, handleSubmit, reset } = useForm<Record<string, string>>();
  function submit(values: Record<string, string>) {
    setState(""); setWhatsappLink("");
    const data: Record<string, string | number> = { ...values, formStartedAt: started };
    const validation = (type === "quote" ? quoteSchema : contactSchema).safeParse(data);
    if (!validation.success) { setState("Please check the required fields and try again."); return; }

    const message = type === "quote"
      ? [
          "Hello SANEJO Agribusiness,",
          "",
          "I would like to request a quote and check availability for:",
          `- Product: ${data.product}`,
          `- Quantity: ${data.quantity} per week`,
          `- Delivery area: ${data.area}`,
          "",
          "My details:",
          `- Name: ${data.name}`,
          `- Business: ${data.company}`,
          `- Phone: ${data.phone}`,
          `- Email: ${data.email}`,
          "",
          `Additional details: ${data.message}`,
        ].join("\n")
      : [
          "Hello SANEJO Agribusiness,",
          "",
          `I would like to get in touch about ${data.interest || "your produce and services"}.`,
          "",
          "My details:",
          `- Name: ${data.name}`,
          `- Phone: ${data.phone}`,
          `- Email: ${data.email}`,
          "",
          "Message:",
          data.message,
        ].join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
    setWhatsappLink(url);
    setState("Your message is ready in WhatsApp. Review it there and tap Send to contact our team.");
    window.open(url, "_blank", "noopener,noreferrer");
    reset();
  }
  return <form className="form-card" onSubmit={handleSubmit(submit)}>
    <h3>{type === "quote" ? "Request a quote" : "Send us a message"}</h3><p>{type === "quote" ? "We will organize your order details into a clear WhatsApp request." : "Your message will open in WhatsApp for you to review and send."}</p>
    <label className="field" style={{ position: "absolute", left: "-10000px" }}>Leave this empty<input {...register("website")} tabIndex={-1} autoComplete="off" /></label>
    {type === "quote" && <><label className="field">Company<input {...register("company")} required placeholder="Your business" /></label><div className="form-row"><label className="field">Product<input {...register("product")} required defaultValue={product} placeholder="What do you need?" /></label><label className="field">Quantity per week<input {...register("quantity")} required placeholder="e.g. 30 kg" /></label></div><label className="field">Delivery area<input {...register("area")} required placeholder="Town or district" /></label></>}
    <div className="form-row"><label className="field">Name<input {...register("name")} required autoComplete="name" placeholder="Your name" /></label><label className="field">Phone<input {...register("phone")} required autoComplete="tel" placeholder="+250 ..." /></label></div>
    <label className="field">Email<input {...register("email")} required type="email" autoComplete="email" placeholder="you@example.com" /></label>
    {type === "contact" && <label className="field">I&apos;m interested in<select {...register("interest")}><option>Buying produce</option><option>Training or internship</option><option>Research partnership</option><option>Other</option></select></label>}
    <label className="field">Message<textarea {...register("message")} required minLength={10} placeholder="How can we help?" /></label>
    <button className="button button-primary" type="submit">Continue to WhatsApp<MessageCircle size={15} /></button>
    {state && <p className="status" role="status">{state} {whatsappLink && <a href={whatsappLink} target="_blank" rel="noreferrer"><u>Open WhatsApp</u></a>}</p>}
  </form>;
}
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [order, setOrder] = useState<string | null>(null);
  const mapReady = useSyncExternalStore(subscribeClientReady, getClientReady, getServerNotReady);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const orderOpener = useRef<HTMLButtonElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const landscapeY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 22]);
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 24);
    handle(); window.addEventListener("scroll", handle, { passive: true }); return () => window.removeEventListener("scroll", handle);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActiveSection(visible.target.id === "why-greenhouse" ? "from-seed-to-delivery" : visible.target.id); }, { rootMargin: "-20% 0px -65% 0px", threshold: [0, .2, .5] });
    ["home", "about", "products", "from-seed-to-delivery", "why-greenhouse", "gallery", "training", "contact"].forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: .45, wheelMultiplier: 1.1, touchMultiplier: 1.08, anchors: { offset: -76 } });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, [reduced]);
  useEffect(() => { if (!menuOpen) return; document.querySelector<HTMLElement>(".mobile-menu a")?.focus(); const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); if (e.key === "Tab") { const nodes = [...document.querySelectorAll<HTMLElement>(".mobile-menu a, .mobile-menu button")]; if (e.shiftKey && document.activeElement === nodes[0]) { e.preventDefault(); nodes.at(-1)?.focus(); } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) { e.preventDefault(); nodes[0]?.focus(); } } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [menuOpen]);
  useEffect(() => { if (!order) { orderOpener.current?.focus(); return; } requestAnimationFrame(() => document.querySelector<HTMLElement>(".drawer input")?.focus()); const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOrder(null); if (e.key === "Tab") { const nodes = [...document.querySelectorAll<HTMLElement>(".drawer button, .drawer a, .drawer input, .drawer textarea, .drawer select")]; if (e.shiftKey && document.activeElement === nodes[0]) { e.preventDefault(); nodes.at(-1)?.focus(); } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) { e.preventDefault(); nodes[0]?.focus(); } } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [order]);
  const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: motionConfig.base, ease: motionConfig.ease } };
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.div className="top-progress" style={{ scaleX: scrollYProgress }} />
    <header className={`nav${scrolled ? " nav-scrolled" : ""}`}><div className="shell nav-inner">
      <a className="brand" href="#home" aria-label="SANEJO Agribusiness home"><Image src={media.logo} alt="SANEJO Agribusiness" width={600} height={164} priority /></a>
      <nav className="nav-links" aria-label="Main navigation">{nav.map((item, i) => { const id = i === 0 ? "home" : idFor(item); return <a key={item} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className={activeSection === id ? "active" : ""}>{item}</a>; })}</nav>
      <a className="button button-primary" href="#contact">Order now</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open navigation" aria-expanded={menuOpen}><Menu /></button>
    </div></header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-menu" role="dialog" aria-modal="true" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .3, ease: motionConfig.ease }} aria-label="Mobile navigation">
      <div className="mobile-menu-head"><Image src={media.logo} alt="SANEJO Agribusiness" width={130} height={86} /><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X /></button></div>
      {nav.map((item, i) => <motion.a key={item} href={`#${i === 0 ? "home" : idFor(item)}`} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .04 * i }}>{item}<ChevronRight size={20} /></motion.a>)}
      <a className="button button-primary" href="#contact" onClick={() => setMenuOpen(false)}>Order now <ArrowRight size={16} /></a>
    </motion.nav>}</AnimatePresence>

    <main id="main">
      <section className="hero" id="home">
        <motion.div className="hero-landscape" style={{ y: landscapeY }} aria-hidden="true"><Image src={media.hero.background} alt="" fill priority={media.hero.priority} sizes="100vw" /></motion.div>
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-ridge" aria-hidden="true" />
        <div className="hero-person"><Image src={media.hero.foreground} alt={media.hero.foregroundAlt} fill priority={media.hero.priority} sizes="(max-width: 900px) 150vw, 76vw" /></div>
        <div className="shell hero-shell"><div className="hero-copy-scene"><div className="hero-content">
          <h1>Fresh from our<br /><span className="green-word">greenhouses,</span><br />all year round.</h1>
          <p className="hero-copy">SANEJO grows fresh tomatoes, cucumbers and bell peppers with care for quality, clean farming and dependable service.</p>
          <div className="hero-actions"><a className="button button-primary" href="#products">See our products <ArrowRight size={16} /></a><a className="button button-outline" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={16} />Chat on WhatsApp</a></div>
        </div></div></div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><ArrowDown size={13} /></a>
      </section>


      <motion.section {...reveal} className="section about-section" id="about"><div className="shell about-feature"><div className="about-photo"><Image src="/images/their-own-photo.png" alt="SANEJO team members working together in a vegetable field" fill sizes="(max-width: 900px) 100vw, 50vw" /></div><div className="about-copy"><span className="eyebrow"><Leaf size={15} />The farm</span><h2 className="section-heading">Vegetables grown for the people we serve.</h2><p className="section-lead">SANEJO Agribusiness grows tomatoes, cucumbers and bell peppers using modern methods that put hygiene, environmental care and market needs first.</p><p>We grow and supply clean, high-quality vegetables with friendly service and fair prices. Our work supports local jobs, farmers, better nutrition and food security.</p><div className="about-facts"><span><strong>Since 2021</strong><small>Rwandan agribusiness</small></span><span><strong>Gakoro</strong><small>Musanze, Rwanda</small></span></div><div className="about-principles"><p><strong>Our vision</strong><br />To lead in quality vegetable farming and agricultural innovation in Rwanda and the region.</p><p><strong>Our values</strong><br />Quality | Integrity | Innovation | Environmental care | Customer satisfaction</p></div></div></div></motion.section>
      <section className="section products-section" id="products"><div className="shell"><div className="products-head"><div><span className="eyebrow"><Leaf size={15} />Grown under cover</span><h2 className="section-heading">Fresh from our greenhouses.</h2><p className="section-lead">Explore what we grow for local markets, hotels and buyers.</p></div><a className="button button-outline" href="#contact">Talk to our team <ArrowRight size={15} /></a></div>
        <div className="product-grid">{products.map(p => <motion.article key={p.name} className="product-card" whileHover={reduced ? {} : { y: -4 }} transition={{ duration: .25 }}>
          <div className={`product-art art-${p.art}`}><Image src={productPhotos[p.name] || farmPhotos[3]} alt={`${p.name} grown at SANEJO`} fill sizes="(max-width: 700px) 50vw, 25vw" /></div><div className="product-body"><h3>{p.name}</h3><p>{p.note}</p><span className="season">{p.season}</span><button className="button button-outline" onClick={e => { orderOpener.current = e.currentTarget; setOrder(p.name); }}>{site.showPrices ? "Order" : "Ask for price"}<ArrowRight size={14} /></button></div>
        </motion.article>)}</div>
      </div></section>

      <section className="section process" id="from-seed-to-delivery"><div className="shell"><span className="eyebrow"><Sprout size={15} />Care at every stage</span><h2 className="section-heading">From seed to delivery.</h2><p className="section-lead">A considered growing process supports consistent quality from the greenhouse to our customers.</p><div className="process-list">{["Propagation", "Planting", "Drip irrigation & nutrition", "Climate control", "Integrated pest management", "Harvest & grading", "Delivery"].map((s, i) => <motion.div className="process-step" key={s} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07, duration: .35 }}><strong>{s}</strong><span>Stage {String(i + 1).padStart(2, "0")}</span></motion.div>)}</div></div></section>

      <motion.section {...reveal} className="section growing-section" id="why-greenhouse"><div className="shell"><div className="growing-heading"><span className="eyebrow"><Factory size={15} />How we grow</span><h2 className="section-heading">A better environment for growing.</h2><p className="section-lead">We use modern, environmentally considerate growing methods to support quality, reliable harvests and better yields.</p></div><div className="growing-feature"><div className="growing-photo"><Image src="/images/their-own-photo-2.png" alt="SANEJO grower caring for greenhouse plants" fill sizes="(max-width: 900px) 100vw, 54vw" /></div><div className="growing-points"><article><span>01</span><div><h3>Protected crops</h3><p>We grow and select clean, high-quality vegetables for our customers.</p></div></article><article><span>02</span><div><h3>Planned harvests</h3><p>We listen to market needs and work to deliver fresh produce on time at fair prices.</p></div></article><article><span>03</span><div><h3>Environmental care</h3><p>We care for the growing environment and the communities connected to our work.</p></div></article></div></div></div></motion.section>

      <section className="section" id="gallery"><div className="shell"><span className="eyebrow"><Leaf size={15} />A look at our work</span><h2 className="section-heading">Growing, learning, harvesting.</h2><p className="section-lead">Inside the greenhouses and alongside the people who grow with us.</p><div className="gallery-grid">{galleryItems.slice(0, 8).map((x, i) => <figure className="gallery-tile" key={x}><Image src={farmPhotos[i % farmPhotos.length]} alt={x} fill sizes="(max-width: 700px) 50vw, 25vw" /><figcaption>{x}</figcaption></figure>)}</div></div></section>

      <section className="section training" id="training"><div className="shell"><div className="training-feature"><div className="training-photo"><Image src={farmPhotos[2]} alt="Students learning greenhouse seedling care" fill sizes="(max-width: 900px) 100vw, 50vw" /></div><div className="training-copy"><span className="eyebrow"><UsersRound size={15} />Knowledge grows here</span><h2 className="section-heading">A greenhouse is a place to learn.</h2><p className="section-lead">Our demonstration farm brings practical growing into reach for farmers, students and research partners.</p><div className="training-links"><div><span>01</span><p><strong>Farmer training</strong><small>Hands-on skills for local growers and young people.</small></p></div><div><span>02</span><p><strong>Student internships</strong><small>Learn through real work in a working greenhouse.</small></p></div><div><span>03</span><p><strong>Research visits</strong><small>Connect classroom questions with growing practice.</small></p></div></div><a className="button button-primary" href="#contact">Learn with SANEJO <ArrowRight size={15} /></a></div></div></div></section>

      <section className="section contact-section" id="contact"><div className="shell contact-grid"><div><span className="eyebrow"><MessageCircle size={15} />Contact</span><h2 className="section-heading">Let’s talk about what you need.</h2><p className="section-lead">Order produce, ask about training, or start a conversation with our team.</p><div className="contact-links"><a className="contact-link" href={`tel:${site.phone.replaceAll(" ", "")}`}><span><Phone size={19} /></span><span><strong>{site.phone}</strong><small>Call the SANEJO team</small></span></a><a className="contact-link" href={`https://wa.me/${site.whatsapp}`}><span><MessageCircle size={19} /></span><span><strong>Chat on WhatsApp</strong><small>Usually the quickest way to reach us</small></span></a><a className="contact-link" href={`mailto:${site.email}`}><span><Send size={18} /></span><span><strong>{site.email}</strong><small>Email the team</small></span></a></div><div className="map-shell"><div className="map-fallback" aria-hidden="true"><span className="map-contour contour-a" /><span className="map-contour contour-b" /><span className="map-contour contour-c" /><span className="map-road road-a" /><span className="map-road road-b" /><span className="map-marker"><MapPin size={22} /></span><span className="map-label"><strong>Gakoro</strong><small>Gacaca | Musanze, Rwanda</small></span></div>{mapReady && <iframe className="map-frame" title="Map of Gakoro, Gacaca, Musanze, Rwanda" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=29.68%2C-1.53%2C29.75%2C-1.46&layer=mapnik&marker=-1.495575%2C29.711156" />}</div><a className="map-directions" href="https://www.google.com/maps/search/?api=1&query=Musasa%2C+Gacaca%2C+Gakoro%2C+Musanze%2C+Rwanda" target="_blank" rel="noreferrer"><MapPin size={16} /> Open directions in Google Maps <ArrowRight size={14} /></a></div><ContactForm /></div></section>
    </main>
    <footer className="footer"><div className="shell"><div className="footer-topline"><span>GROWN WITH CARE IN MUSANZE</span><a href="#home">Back to the top <ArrowRight size={14} /></a></div><div className="footer-grid"><div className="footer-brand"><Image src={media.logo} alt="SANEJO Agribusiness" width={600} height={164} /><p>Good food starts close to home. We grow fresh produce and share practical greenhouse knowledge from Gakoro, Rwanda.</p><span className="footer-hours"><Clock3 size={15} />{site.openingHours}</span></div><div><h3>Explore SANEJO</h3><div className="footer-links">{nav.slice(1).map(s => <a href={`#${idFor(s)}`} key={s}>{s}<ArrowRight size={13} /></a>)}</div></div><div><h3>Talk with our team</h3><div className="footer-contact"><a href={`tel:${site.phone.replaceAll(" ", "")}`}><span><Phone size={16} /></span><span><small>Call us</small>{site.phone}</span></a><a href={`mailto:${site.email}`}><span><Send size={16} /></span><span><small>Email</small>{site.email}</span></a><a href="https://maps.google.com/?q=Musasa,+Gacaca,+Gakoro,+Musanze,+Rwanda" target="_blank" rel="noreferrer"><span><MapPin size={16} /></span><span><small>Visit</small>Musasa, Gacaca, Gakoro, Rwanda</span></a></div></div></div><div className="footer-social"><a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /><span>Instagram</span></a><a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /><span>Facebook</span></a><a href={site.social.x} target="_blank" rel="noreferrer" aria-label="X / Twitter"><Twitter size={19} /><span>X</span></a><a href={site.social.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={19} /><span>TikTok</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SANEJO Agribusiness Ltd</span><span>Fresh from our greenhouses, all year round.</span></div></div></footer>
    <AnimatePresence>{order && <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setOrder(null); }}><motion.aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="order-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .3, ease: motionConfig.ease }}><div className="drawer-head"><h2 id="order-title">Ask about {order}</h2><button className="icon-button" onClick={() => setOrder(null)} aria-label="Close order panel"><X /></button></div><p className="section-lead">Share what you need and our team will confirm availability and pricing.</p><ContactForm type="quote" product={order} /></motion.aside></motion.div>}</AnimatePresence>
    {scrolled && <a className="floating-whatsapp" href={`https://wa.me/${site.whatsapp}`} aria-label="Chat with SANEJO on WhatsApp" target="_blank" rel="noreferrer"><MessageCircle size={25} /></a>}
  </>;
}
