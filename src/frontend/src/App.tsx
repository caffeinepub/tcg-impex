import {
  Award,
  Briefcase,
  Building2,
  CheckCircle,
  ChevronRight,
  Hammer,
  Handshake,
  HardHat,
  Home,
  Layers,
  MapPin,
  Menu,
  Package,
  PenTool,
  Phone,
  ShoppingBag,
  Truck,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Applications", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

const PRODUCTS = [
  {
    title: "Bagasse Particle Boards",
    img: "/assets/generated/product-particle-board.dim_600x400.jpg",
    desc: "Eco-friendly bagasse particle boards. Available in OSB & BSB variants for modular furniture and interiors.",
    tag: "Eco-Friendly",
  },
  {
    title: "Interior MDF",
    img: "/assets/generated/product-mdf.dim_600x400.jpg",
    desc: "Smooth, consistent density Interior MDF boards ideal for modular furniture, kitchen cabinets, wardrobes.",
    tag: "Best Seller",
  },
  {
    title: "Exterior MDF",
    img: "/assets/generated/product-mdf.dim_600x400.jpg",
    desc: "Weather-resistant Exterior MDF boards for outdoor applications, facades and durable construction.",
    tag: "Durable",
  },
  {
    title: "HDMR / HDWR Boards",
    img: "/assets/generated/product-hdmr.dim_600x400.jpg",
    desc: "High Density Moisture Resistant (HDMR) & Water Resistant (HDWR) boards in OSL & BSL. Ideal for kitchens and bathrooms.",
    tag: "Moisture Resistant",
  },
  {
    title: "Pre-Laminates",
    img: "/assets/generated/product-laminates.dim_600x400.jpg",
    desc: "Pre-laminated boards with a wide variety of textures and finishes. Ready-to-use for furniture manufacturing.",
    tag: "Wide Range",
  },
  {
    title: "Super HDF / Boilo",
    img: "/assets/generated/product-hdmr.dim_600x400.jpg",
    desc: "Super HDF and Boilo boards – ultra-dense panels for flooring, wall paneling and heavy-duty applications.",
    tag: "Ultra-Dense",
  },
];

const INDUSTRIES = [
  { icon: Home, label: "Interior Design" },
  { icon: Package, label: "Modular Furniture" },
  { icon: Wrench, label: "Kitchen Cabinets" },
  { icon: Layers, label: "Wardrobe & Shutters" },
  { icon: PenTool, label: "Wall Paneling" },
  { icon: Building2, label: "Flooring" },
  { icon: Briefcase, label: "Office Furniture" },
  { icon: Hammer, label: "Carpentry" },
  { icon: HardHat, label: "Construction" },
  { icon: ShoppingBag, label: "Commercial Shopfitting" },
];

const FEATURES = [
  {
    icon: Award,
    label: "Consistent Quality",
    desc: "Every board meets strict quality benchmarks",
  },
  {
    icon: Truck,
    label: "Reliable Supply",
    desc: "On-time delivery backed by strong logistics",
  },
  {
    icon: Layers,
    label: "Wide Product Range",
    desc: "Bagasse Particle Boards, MDF, HDMR, HDWR, Pre-Laminates, Super HDF & Boilo",
  },
  {
    icon: Handshake,
    label: "Strong Dealer Support",
    desc: "Dedicated support for dealers and distributors",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const year = new Date().getFullYear();

  return (
    <div className="font-poppins min-h-screen bg-[#F6F3EE]">
      {/* ─── NAVBAR ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 bg-white ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0"
            data-ocid="nav.link"
          >
            <div className="w-10 h-10 rounded-full bg-[#3B2418] flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#B88A4A]" />
            </div>
            <div>
              <div className="font-bold text-[#3B2418] text-base leading-tight tracking-wide">
                TCG IMPEX
              </div>
              <div className="text-[10px] text-[#B88A4A] leading-tight font-medium">
                Quality Boards. Trusted Supply.
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 ml-8 flex-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[#5B4A3E] hover:text-[#3B2418] transition-colors"
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 ml-auto">
            <a
              href="tel:+919354190467"
              className="flex items-center gap-1.5 text-sm text-[#5B4A3E] hover:text-[#3B2418] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B88A4A]" />
              <span className="font-medium">+91 93541 90467</span>
            </a>
            <a
              href="tel:+917011485318"
              className="flex items-center gap-2 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-full px-5 py-2.5 font-bold text-sm shadow-lg hover:scale-105 transition-all duration-200"
              data-ocid="nav.primary_button"
            >
              <Phone className="w-4 h-4" />
              &#128222; Call: +91 70114 85318
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden ml-auto p-2 text-[#3B2418]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E2D6C7] px-4 pb-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#5B4A3E] hover:text-[#3B2418]"
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+917011485318"
              className="flex items-center justify-center gap-2 w-full mt-3 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-full py-3 font-bold text-sm"
              data-ocid="nav.primary_button"
              onClick={() => setMenuOpen(false)}
            >
              <Phone className="w-4 h-4" />
              &#128222; Call: +91 70114 85318
            </a>
          </div>
        )}
      </header>

      {/* ─── HERO ─── */}
      <section
        id="home"
        className="relative min-h-[640px] flex items-center justify-center text-center pt-16"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-boards.dim_1400x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="hero.section"
      >
        <div className="absolute inset-0 bg-[#3B2418]/75" />
        <div className="relative z-10 max-w-[880px] mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#B88A4A] font-semibold tracking-widest text-sm uppercase mb-4">
              12+ Years of Trusted Experience
            </p>
            <h1 className="text-white font-extrabold text-4xl md:text-5xl lg:text-[52px] leading-tight mb-5">
              Delhi&apos;s Trusted Supplier of{" "}
              <span className="text-[#B88A4A]">
                Bagasse Particle Board, MDF &amp; HDMR
              </span>
            </h1>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-3 max-w-[680px] mx-auto">
              Premium Bagasse Particle Boards, Interior &amp; Exterior MDF,
              HDMR, HDWR, Pre-Laminates, Super HDF &amp; Boilo boards. Supplied
              to dealers, contractors, architects and furniture manufacturers
              across Delhi NCR.
            </p>

            {/* HERO PHONE CTAs – large & bold */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-8">
              <a
                href="tel:+917011485318"
                className="flex items-center gap-3 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-2xl px-7 py-4 font-extrabold text-xl md:text-2xl shadow-xl hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="hero.primary_button"
              >
                <Phone className="w-6 h-6" />
                +91 70114 85318
              </a>
              <a
                href="tel:+919354190467"
                className="flex items-center gap-3 bg-white/15 hover:bg-white/25 border-2 border-white/60 text-white rounded-2xl px-7 py-4 font-extrabold text-xl md:text-2xl shadow-lg hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="hero.secondary_button"
              >
                <Phone className="w-6 h-6" />
                +91 93541 90467
              </a>
            </div>

            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#B88A4A] hover:bg-[#B88A4A] text-[#B88A4A] hover:text-white font-semibold px-8 py-3 text-sm transition-all duration-200"
            >
              View All Products
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section
        id="products"
        className="py-20 bg-[#F6F3EE]"
        data-ocid="products.section"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-2">
              Our Range
            </p>
            <h2 className="text-[#3B2418] font-bold text-3xl md:text-4xl tracking-wide uppercase">
              Product Portfolio
            </h2>
            <p className="text-[#5B4A3E] mt-3 text-sm max-w-[680px] mx-auto">
              Bagasse Particle Board &middot; Panel Board &middot; Interior MDF
              &middot; Exterior MDF &middot; HDMR &middot; HDWR &middot;
              Pre-Laminates &middot; Super HDF &middot; Boilo
            </p>
            <div className="w-16 h-1 bg-[#B88A4A] mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-[12px] border border-[#E2D6C7] shadow-card overflow-hidden group"
                data-ocid={`products.item.${i + 1}`}
              >
                <div className="overflow-hidden h-48 relative">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#3B2418] text-[#B88A4A] text-xs font-bold px-2.5 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[#3B2418] font-semibold text-base mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[#5B4A3E] text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                  <a
                    href="tel:+917011485318"
                    className="inline-flex items-center gap-1.5 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-full px-4 py-2 text-sm font-semibold hover:scale-105 transition-all duration-200"
                    data-ocid={`products.link.${i + 1}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call to Order
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MID-PAGE CTA BAND ─── */}
      <section className="py-16 bg-[#3B2418]" data-ocid="cta.section">
        <div className="max-w-[1000px] mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-3">
              Best Rates in Delhi
            </p>
            <h2 className="text-white font-bold text-2xl md:text-3xl lg:text-4xl mb-3">
              Get the Best Prices on Particle Boards &amp; Panels
            </h2>
            <p className="text-white/75 text-base mb-10">
              Talk to our experts now for bulk pricing, dealer rates and
              availability
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <a
                href="tel:+917011485318"
                className="flex items-center gap-3 bg-[#B88A4A] hover:bg-[#9a7237] text-white rounded-2xl px-8 py-5 font-extrabold text-2xl md:text-3xl shadow-2xl hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="cta.primary_button"
              >
                <Phone className="w-8 h-8 call-pulse-icon" />
                +91 70114 85318
              </a>
              <a
                href="tel:+919354190467"
                className="flex items-center gap-3 bg-[#B88A4A] hover:bg-[#9a7237] text-white rounded-2xl px-8 py-5 font-extrabold text-2xl md:text-3xl shadow-2xl hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="cta.secondary_button"
              >
                <Phone className="w-8 h-8 call-pulse-icon" />
                +91 93541 90467
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section
        id="about"
        className="py-20 bg-[#E9DCCB]"
        data-ocid="about.section"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image collage */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-3"
            >
              {PRODUCTS.slice(0, 4).map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl overflow-hidden aspect-[4/3] shadow-card"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-3">
                Who We Are
              </p>
              <h2 className="text-[#3B2418] font-bold text-3xl md:text-4xl tracking-wide uppercase mb-5">
                About TCG Impex
              </h2>
              <p className="text-[#5B4A3E] leading-relaxed mb-4">
                With over 12 years of industry experience, TCG Impex is a
                trusted distributor of high-quality panel boards in Delhi NCR.
                We specialise in Bagasse Particle Boards, Interior MDF, Exterior
                MDF, HDMR, HDWR, Pre-Laminates, Super HDF and Boilo boards.
              </p>
              <p className="text-[#5B4A3E] leading-relaxed mb-8">
                Our products cater to dealers, contractors, architects and
                furniture manufacturers. We supply boards in multiple variants
                (OSB, BSB, OSL, BSL) and offer pre-laminated solutions with a
                wide variety of textures and finishes for all interior and
                exterior applications.
              </p>
              <div className="flex gap-4 flex-wrap mb-8">
                <div className="bg-[#3B2418] text-white rounded-xl px-6 py-4 text-center">
                  <div className="text-2xl font-extrabold text-[#B88A4A]">
                    12+
                  </div>
                  <div className="text-xs mt-1 font-medium">
                    Years Experience
                  </div>
                </div>
                <div className="bg-[#3B2418] text-white rounded-xl px-6 py-4 text-center">
                  <div className="text-2xl font-extrabold text-[#B88A4A]">
                    500+
                  </div>
                  <div className="text-xs mt-1 font-medium">
                    Trusted Dealers
                  </div>
                </div>
                <div className="bg-[#3B2418] text-white rounded-xl px-6 py-4 text-center">
                  <div className="text-2xl font-extrabold text-[#B88A4A]">
                    6+
                  </div>
                  <div className="text-xs mt-1 font-medium">Product Lines</div>
                </div>
              </div>
              <a
                href="tel:+917011485318"
                className="inline-flex items-center gap-2 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-full px-6 py-3 font-bold text-base shadow-lg hover:scale-105 transition-all duration-200"
                data-ocid="about.primary_button"
              >
                <Phone className="w-5 h-5" />
                Call for Dealer Rates
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES / APPLICATIONS ─── */}
      <section
        id="industries"
        className="py-20 bg-white"
        data-ocid="industries.section"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-2">
              Applications
            </p>
            <h2 className="text-[#3B2418] font-bold text-3xl md:text-4xl tracking-wide uppercase">
              Industries We Serve
            </h2>
            <div className="w-16 h-1 bg-[#B88A4A] mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {INDUSTRIES.map((ind, i) => (
              <motion.div
                key={ind.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col items-center gap-3 p-5 rounded-xl border border-[#E2D6C7] bg-[#F6F3EE] hover:border-[#B88A4A] hover:bg-[#E9DCCB] transition-colors"
                data-ocid={`industries.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-[#3B2418] flex items-center justify-center">
                  <ind.icon className="w-6 h-6 text-[#B88A4A]" />
                </div>
                <span className="text-[#3B2418] text-sm font-semibold text-center">
                  {ind.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-20 bg-[#F6F3EE]" data-ocid="features.section">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-2">
              Our Strengths
            </p>
            <h2 className="text-[#3B2418] font-bold text-3xl md:text-4xl tracking-wide uppercase">
              Why Choose TCG Impex?
            </h2>
            <div className="w-16 h-1 bg-[#B88A4A] mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-[#E2D6C7] rounded-xl p-6 text-center shadow-card"
                data-ocid={`features.item.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-[#E9DCCB] flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-7 h-7 text-[#B88A4A]" />
                </div>
                <div className="flex items-center justify-center gap-1.5 mb-2">
                  <CheckCircle className="w-4 h-4 text-[#B88A4A]" />
                  <h3 className="text-[#3B2418] font-semibold text-base">
                    {f.label}
                  </h3>
                </div>
                <p className="text-[#5B4A3E] text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT (no form) ─── */}
      <section
        id="contact"
        className="py-20 bg-[#E9DCCB]"
        data-ocid="contact.section"
      >
        <div className="max-w-[900px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="text-[#B88A4A] text-sm font-semibold tracking-widest uppercase mb-2">
              Call Us
            </p>
            <h2 className="text-[#3B2418] font-bold text-3xl md:text-4xl tracking-wide uppercase mb-4">
              Ready to Order? Call Us Now
            </h2>
            <div className="w-16 h-1 bg-[#B88A4A] mx-auto mb-10 rounded-full" />

            {/* BIG PHONE CTAs */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-stretch mb-12">
              <a
                href="tel:+917011485318"
                className="flex items-center gap-4 bg-[#3B2418] hover:bg-[#4e3224] text-white rounded-2xl px-8 py-6 font-extrabold text-2xl md:text-3xl lg:text-4xl shadow-2xl hover:scale-105 transition-all duration-200 justify-center"
                data-ocid="contact.primary_button"
              >
                <Phone className="w-9 h-9 text-[#B88A4A] shrink-0" />
                <span>+91 70114 85318</span>
              </a>
              <a
                href="tel:+919354190467"
                className="flex items-center gap-4 bg-[#3B2418] hover:bg-[#4e3224] text-white rounded-2xl px-8 py-6 font-extrabold text-2xl md:text-3xl lg:text-4xl shadow-2xl hover:scale-105 transition-all duration-200 justify-center"
                data-ocid="contact.secondary_button"
              >
                <Phone className="w-9 h-9 text-[#B88A4A] shrink-0" />
                <span>+91 93541 90467</span>
              </a>
            </div>

            {/* Address + Hours */}
            <div className="bg-white rounded-2xl border border-[#E2D6C7] p-6 shadow-card mb-6 max-w-[600px] mx-auto text-left">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-10 h-10 rounded-full bg-[#3B2418] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#B88A4A]" />
                </div>
                <div>
                  <div className="font-semibold text-[#3B2418] mb-1">
                    Our Address
                  </div>
                  <a
                    href="https://maps.app.goo.gl/Eqn1UKtWuM726VqB8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5B4A3E] text-sm leading-relaxed hover:text-[#3B2418]"
                  >
                    A-3, Veer Singh Colony, Block C, Pocket F,
                    <br />
                    Budh Vihar Phase II, Budh Vihar, Delhi &ndash; 110086
                    <span className="text-[#B88A4A] font-medium ml-1">
                      &#8599; View on Maps
                    </span>
                  </a>
                </div>
              </div>
              <div className="border-t border-[#E2D6C7] pt-5">
                <div className="font-semibold text-[#3B2418] mb-3 text-sm">
                  Business Hours
                </div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-[#5B4A3E]">
                    Monday &ndash; Saturday
                  </span>
                  <span className="text-[#3B2418] font-semibold">
                    9:00 AM &ndash; 7:00 PM
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#5B4A3E]">Sunday</span>
                  <span className="text-[#3B2418] font-semibold">
                    By Appointment
                  </span>
                </div>
              </div>
            </div>

            {/* Dealer note */}
            <div className="flex items-center justify-center gap-2 bg-[#B88A4A]/10 border border-[#B88A4A]/30 rounded-xl px-6 py-4 max-w-[500px] mx-auto">
              <Users className="w-5 h-5 text-[#B88A4A] shrink-0" />
              <p className="text-[#5B4A3E] text-sm">
                <span className="font-semibold text-[#3B2418]">
                  Dealer Enquiries Welcome.
                </span>{" "}
                Contact us for bulk pricing and dealership opportunities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── BOTTOM CTA SECTION ─── */}
      <section className="py-16 bg-[#3B2418]" data-ocid="bottom-cta.section">
        <div className="max-w-[1000px] mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-white font-extrabold text-2xl md:text-3xl lg:text-4xl mb-4">
              12+ Years of Trusted Particle Board &amp; Panel Board Supply in
              Delhi
            </h2>
            <p className="text-white/75 text-base mb-2">
              Bagasse Particle Boards &middot; MDF &middot; HDMR &middot; HDWR
              &middot; Pre-Laminates &middot; Super HDF &middot; Boilo
            </p>
            <p className="text-white/50 text-sm mb-8">
              All available in bulk for dealers, contractors, architects and
              furniture manufacturers
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <a
                href="tel:+917011485318"
                className="flex items-center gap-3 bg-[#E07B24] hover:bg-[#c86e1f] text-white rounded-2xl px-8 py-5 font-extrabold text-xl md:text-2xl shadow-2xl hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="bottom-cta.primary_button"
              >
                <Phone className="w-7 h-7" />
                Call Us: +91 70114 85318
              </a>
              <a
                href="tel:+919354190467"
                className="flex items-center gap-3 bg-[#B88A4A] hover:bg-[#9a7237] text-white rounded-2xl px-8 py-5 font-extrabold text-xl md:text-2xl shadow-2xl hover:scale-105 transition-all duration-200 w-full sm:w-auto justify-center"
                data-ocid="bottom-cta.secondary_button"
              >
                <Phone className="w-7 h-7" />
                Call Us: +91 93541 90467
              </a>
            </div>
            <p className="text-white/40 text-xs mt-8">
              Serving dealers, contractors, architects and furniture
              manufacturers across Delhi NCR
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        className="bg-[#2A1A0F] text-white pt-14 pb-6"
        data-ocid="footer.panel"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#B88A4A]/20 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-[#B88A4A]" />
                </div>
                <div>
                  <div className="font-bold text-white text-base tracking-wide">
                    TCG IMPEX
                  </div>
                  <div className="text-[10px] text-[#B88A4A]">
                    Quality Boards. Trusted Supply.
                  </div>
                </div>
              </div>
              <p className="text-white/65 text-sm leading-relaxed">
                Trusted distributor of Bagasse Particle Board, MDF, HDMR, HDWR,
                Pre-Laminates, Super HDF and Boilo boards with 12+ years of
                industry experience in Delhi NCR.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[#B88A4A] font-semibold text-sm uppercase tracking-widest mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-white/70 text-sm hover:text-[#B88A4A] transition-colors"
                      data-ocid="footer.link"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-[#B88A4A] font-semibold text-sm uppercase tracking-widest mb-4">
                Products
              </h4>
              <ul className="space-y-2">
                {[
                  "Bagasse Particle Board",
                  "Interior MDF",
                  "Exterior MDF",
                  "HDMR / HDWR Boards",
                  "Pre-Laminates",
                  "Super HDF / Boilo",
                ].map((p) => (
                  <li key={p}>
                    <a
                      href="#products"
                      className="text-white/70 text-sm hover:text-[#B88A4A] transition-colors"
                      data-ocid="footer.link"
                    >
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#B88A4A] font-semibold text-sm uppercase tracking-widest mb-4">
                Contact Info
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B88A4A] shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">
                    Budh Vihar Phase II, Delhi &ndash; 110086
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B88A4A] shrink-0" />
                  <a
                    href="tel:+917011485318"
                    className="text-[#B88A4A] font-bold text-base hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    +91 70114 85318
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B88A4A] shrink-0" />
                  <a
                    href="tel:+919354190467"
                    className="text-[#B88A4A] font-bold text-base hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    +91 93541 90467
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
            <span>&copy; {year} TCG Impex. All rights reserved.</span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              Built with &#9829; using caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING CALL BUTTON ─── */}
      <a
        href="tel:+917011485318"
        className="float-call-btn fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl"
        aria-label="Call TCG Impex: +91 70114 85318"
        data-ocid="cta.button"
      >
        <Phone className="w-7 h-7" />
      </a>
    </div>
  );
}
