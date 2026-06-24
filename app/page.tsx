"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* ===== Fonts ===== */
const FF_PLAY = "var(--font-playfair), serif";
const FF_BEBAS = "var(--font-bebas), sans-serif";
const FF_PINYON = "var(--font-pinyon), cursive";
const FF_MAN = "var(--font-manrope), sans-serif";

const GOLD = "#c9a45c";

/* ===== WhatsApp link ===== */
const WA_LINK =
  "https://wa.me/34611434736?text=" +
  encodeURIComponent("Hola, quería reservar una cita en Barbería El Ejemplo");

/* ===== WhatsApp glyph ===== */
function WhatsApp({ size, fill }: { size: number; fill: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.82c0 4.54-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01s-.43.06-.66.31c-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

/* ===== Service / gallery icons (stroke = currentColor) ===== */
const icoScissors = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
    <line x1="8.5" y1="7.7" x2="20" y2="16" /><line x1="8.5" y1="16.3" x2="20" y2="8" />
  </svg>
);
const icoCombo = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="6" cy="7" r="2.4" /><circle cx="6" cy="17" r="2.4" />
    <line x1="8" y1="8.3" x2="20" y2="15" /><line x1="8" y1="15.7" x2="14" y2="12" /><path d="M15 14l6 3" />
  </svg>
);
const icoRazor = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M3 14c4-1 9-3 13-7l2 2c-3 4-8 7-12 8z" /><line x1="16" y1="16" x2="21" y2="21" />
  </svg>
);
const icoBeard = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M6 4v5a6 6 0 0012 0V4" /><path d="M8 12c0 4 1.6 7 4 7s4-3 4-7" />
  </svg>
);
const icoChild = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="8" r="4" /><path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
  </svg>
);
const icoCrown = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" />
  </svg>
);
const icoComb = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M3 9h18" /><path d="M5 9v6M9 9v6M13 9v6M17 9v6M21 9v6" />
  </svg>
);
const icoBrush = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M9 14l6-6" /><path d="M14 4l6 6-3 3-6-6z" /><path d="M9 14c-3 1-5 4-5 6 2 0 5-2 6-5z" />
  </svg>
);

/* ===== Data ===== */
type Service = { name: string; price: string; desc: string; icon: ReactNode };
const services: Service[] = [
  { name: "Corte clásico", price: "15€", desc: "Corte personalizado a tijera y máquina, lavado incluido.", icon: icoScissors },
  { name: "Corte + barba", price: "22€", desc: "El combo más pedido. Corte completo y arreglo de barba a navaja.", icon: icoCombo },
  { name: "Afeitado tradicional", price: "18€", desc: "Afeitado a navaja con toallas calientes y aceites.", icon: icoRazor },
  { name: "Arreglo de barba", price: "12€", desc: "Perfilado, recorte y cuidado con aceites premium.", icon: icoBeard },
  { name: "Corte infantil", price: "12€", desc: "Para niños hasta 12 años, con paciencia y mimo.", icon: icoChild },
  { name: "Ritual Premium", price: "35€", desc: "Corte + barba + tratamiento facial + masaje craneal.", icon: icoCrown },
];

const galIcons = [icoScissors, icoRazor, icoBeard, icoComb, icoBrush, icoCombo, icoScissors, icoRazor];
const galHeights = [240, 300, 210, 280, 320, 230, 290, 250];

const testimonials = [
  { initials: "CM", name: "Carlos M.", area: "Centro", text: "El mejor corte que me han hecho en Córdoba. Ambiente increíble y trato de 10." },
  { initials: "JR", name: "Javier R.", area: "Cañero", text: "Reservé por WhatsApp en un minuto. Llegué y no esperé nada. Profesionales de verdad." },
  { initials: "AL", name: "Andrés L.", area: "Vial Norte", text: "Voy desde hace 3 años. Mi barbero ya sabe cómo me gusta. Como en casa." },
];

const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#nosotros", label: "Sobre nosotros" },
  { href: "#contacto", label: "Contacto" },
];

const trustItems = [
  { icon: "✂", size: 20, text: "15 años de oficio" },
  { icon: "★", size: 18, text: "Valoración 4.9/5 en Google" },
  { icon: "📍", size: 18, text: "Centro de Córdoba" },
  { icon: "💬", size: 18, text: "Reserva en 30 segundos" },
];

/* Detecta viewport móvil (mismo breakpoint que el CSS) */
function useIsMobile(maxWidth = 860) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width:${maxWidth}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [maxWidth]);
  return isMobile;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isMobile = useIsMobile();
  const [trustIdx, setTrustIdx] = useState(0);
  const [galIdx, setGalIdx] = useState(0);
  const [waPopup, setWaPopup] = useState(false);

  /* Notificación de WhatsApp: aparece a los 3s (una sola vez) */
  useEffect(() => {
    const id = setTimeout(() => setWaPopup(true), 3000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Trust strip: auto-avance cada 1.5s en móvil */
  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => setTrustIdx((i) => (i + 1) % trustItems.length), 1500);
    return () => clearInterval(id);
  }, [isMobile]);

  /* Galería: auto-avance cada 3s en móvil */
  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => setGalIdx((i) => (i + 1) % galHeights.length), 3000);
    return () => clearInterval(id);
  }, [isMobile]);

  const galPrev = () => setGalIdx((i) => (i + galHeights.length - 1) % galHeights.length);
  const galNext = () => setGalIdx((i) => (i + 1) % galHeights.length);

  const toggleMenu = () => setMenuOpen((o) => !o);
  const closeLightbox = () => setLightbox(null);
  const prevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightbox((l) => (l === null ? l : (l + 8 - 1) % 8));
  };
  const nextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightbox((l) => (l === null ? l : (l + 1) % 8));
  };

  const navBg = scrolled ? "rgba(10,10,10,0.92)" : "rgba(14,14,14,0.45)";
  const navBorder = scrolled ? "rgba(201,164,92,0.28)" : "rgba(201,164,92,0.12)";

  return (
    <div style={{ position: "relative", overflowX: "hidden" }}>
      {/* ============ NAV FIJA ============ */}
      <nav
        className="sec-pad"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, height: 72,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 40px", background: navBg, backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${navBorder}`,
          transition: "background .35s ease, border-color .35s ease",
        }}
      >
        <a href="#inicio" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <span style={{ width: 38, height: 38, border: `1.5px solid ${GOLD}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 20, flex: "none" }}>E</span>
          <span style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 18, letterSpacing: ".02em", whiteSpace: "nowrap" }}></span>
        </a>
        <div className="desk-nav" style={{ display: "flex", gap: 32, fontSize: 13.5, letterSpacing: ".04em", color: "#f2e8d5" }}>
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="navlink" style={{ color: "#f2e8d5", textDecoration: "none" }}>{n.label}</a>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold"
            style={{ display: "flex", alignItems: "center", gap: 9, background: GOLD, color: "#0e0e0e", padding: "11px 18px", borderRadius: 3, fontWeight: 700, fontSize: 12.5, letterSpacing: ".04em", textDecoration: "none" }}>
            <WhatsApp size={16} fill="#0e0e0e" />
            <span className="nav-cta-text">Reservar por WhatsApp</span>
            <span style={{ display: "none" }} className="nav-cta-icon-only">Reservar</span>
          </a>
          <button className="burger" onClick={toggleMenu} aria-label="Abrir menú"
            style={{ display: "none", width: 42, height: 42, border: "1px solid rgba(201,164,92,.4)", background: "transparent", borderRadius: 3, flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, cursor: "pointer" }}>
            <span style={{ width: 18, height: 1.5, background: GOLD, display: "block" }} />
            <span style={{ width: 18, height: 1.5, background: GOLD, display: "block" }} />
            <span style={{ width: 18, height: 1.5, background: GOLD, display: "block" }} />
          </button>
        </div>
      </nav>

      {/* mobile menu overlay */}
      <div style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(10,9,8,.97)", backdropFilter: "blur(6px)", display: menuOpen ? "flex" : "none", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <button onClick={toggleMenu} aria-label="Cerrar menú" style={{ position: "absolute", top: 24, right: 28, background: "transparent", border: "none", color: GOLD, fontSize: 30, cursor: "pointer", lineHeight: 1 }}>×</button>
        <div style={{ fontFamily: FF_PINYON, color: GOLD, fontSize: 34, marginBottom: 14 }}>desde 1985</div>
        {navItems.map((n) => (
          <a key={n.href} href={n.href} onClick={toggleMenu} style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 30, textDecoration: "none", padding: 10 }}>{n.label}</a>
        ))}
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={toggleMenu} style={{ marginTop: 18, background: GOLD, color: "#0e0e0e", padding: "14px 26px", borderRadius: 3, fontWeight: 700, letterSpacing: ".05em", textDecoration: "none" }}>✆ RESERVAR POR WHATSAPP</a>
      </div>

      {/* ============ HERO ============ */}
      <header id="inicio" style={{ position: "relative", minHeight: "100vh", background: "linear-gradient(165deg,#0e0e0e 0%,#1a1512 60%,#0e0e0e 100%)", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 90px" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: FF_PLAY, fontWeight: 900, fontSize: "min(80vw,720px)", lineHeight: 1, color: "rgba(201,164,92,.055)", pointerEvents: "none", userSelect: "none" }}>E</div>
        <div style={{ position: "absolute", inset: 0, opacity: .5, background: "repeating-linear-gradient(135deg, rgba(255,255,255,.012) 0 2px, transparent 2px 4px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 300, background: "radial-gradient(60% 100% at 50% 0%, rgba(201,164,92,.10), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          
          <div data-reveal style={{ fontFamily: FF_PINYON, color: GOLD, fontSize: "clamp(34px,5vw,50px)", lineHeight: 1, marginBottom: 2 }}>desde 1985</div>
          <h1 data-reveal className="hero-h1" style={{ fontFamily: FF_PLAY, fontWeight: 900, textTransform: "uppercase", color: "#f2e8d5", fontSize: "clamp(46px,9vw,120px)", lineHeight: .92, letterSpacing: ".005em" }}>El arte<br />clásico</h1>
          <div data-reveal style={{ fontFamily: FF_BEBAS, color: "rgba(242,232,213,.85)", fontSize: "clamp(18px,2.4vw,26px)", letterSpacing: ".3em", marginTop: 16 }}>DE LA BARBERÍA</div>
          <p data-reveal style={{ fontFamily: FF_MAN, color: "rgba(242,232,213,.6)", fontSize: "clamp(15px,1.6vw,18px)", marginTop: 24, maxWidth: 520 }}>Cortes y afeitados de tradición en el centro de Córdoba</p>
          <div data-reveal style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap", justifyContent: "center" }}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary"
              style={{ display: "flex", alignItems: "center", gap: 9, background: GOLD, color: "#0e0e0e", padding: "17px 30px", borderRadius: 3, fontWeight: 700, fontSize: 14, letterSpacing: ".06em", textDecoration: "none", boxShadow: "0 8px 30px rgba(201,164,92,.25)" }}>
              <WhatsApp size={17} fill="#0e0e0e" />
              RESERVAR POR WHATSAPP
            </a>
            <a href="#servicios" className="btn-outline" style={{ display: "flex", alignItems: "center", gap: 9, border: `1.5px solid ${GOLD}`, color: GOLD, padding: "17px 30px", borderRadius: 3, fontWeight: 700, fontSize: 14, letterSpacing: ".06em", textDecoration: "none" }}>VER SERVICIOS</a>
          </div>
          <div data-reveal style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 34, fontSize: 12.5, color: "rgba(242,232,213,.7)", border: "1px solid rgba(201,164,92,.35)", padding: "8px 16px", borderRadius: 30, background: "rgba(14,14,14,.4)" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#5cc97a", display: "inline-block", boxShadow: "0 0 8px #5cc97a" }} /> Abierto hoy · L–S 10:00 – 20:00
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 5, background: "repeating-linear-gradient(45deg,#c9a45c 0 14px,#1a1a1a 14px 28px)", backgroundSize: "auto 28px", animation: "spinpole 1.2s linear infinite", opacity: .85 }} />
      </header>

      {/* ============ FRANJA DE CONFIANZA ============ */}
      <section style={{ background: "#1a1a1a", borderTop: "1px solid rgba(201,164,92,.25)", borderBottom: "1px solid rgba(201,164,92,.25)" }}>
        {isMobile ? (
          /* Móvil: slider automático cada 1.5s */
          <div style={{ padding: "16px 20px 14px" }}>
            <div style={{ position: "relative", height: 26 }}>
              {trustItems.map((b, i) => (
                <div key={i} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 11, textAlign: "center", opacity: i === trustIdx ? 1 : 0, transition: "opacity .5s ease", pointerEvents: "none", willChange: "opacity" }}>
                  <span style={{ color: GOLD, fontSize: b.size }}>{b.icon}</span>
                  <span style={{ fontSize: 14, color: "#f2e8d5", fontWeight: 500, whiteSpace: "nowrap" }}>{b.text}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 12 }}>
              {trustItems.map((_, i) => (
                <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i === trustIdx ? GOLD : "rgba(201,164,92,.3)", transition: "background .3s ease" }} />
              ))}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
            {trustItems.map((b, i) => (
              <div key={i} style={{ flex: "1 1 220px", display: "flex", alignItems: "center", justifyContent: "center", gap: 11, padding: "24px 20px", borderRight: i < trustItems.length - 1 ? "1px solid rgba(201,164,92,.18)" : undefined, textAlign: "center" }}>
                <span style={{ color: GOLD, fontSize: b.size }}>{b.icon}</span>
                <span style={{ fontSize: 14, color: "#f2e8d5", fontWeight: 500 }}>{b.text}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ============ SERVICIOS ============ */}
      <section id="servicios" className="sec-pad" style={{ background: "#0e0e0e", padding: isMobile ? "64px 22px" : "100px 40px", scrollMarginTop: 72 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div data-reveal style={{ textAlign: "center", marginBottom: isMobile ? 34 : 56 }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 10 }}>TARIFAS</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, textTransform: "uppercase", color: "#f2e8d5", fontSize: "clamp(34px,5vw,54px)", lineHeight: 1.04 }}>Nuestros servicios</h2>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, margin: "18px auto 0", maxWidth: 340 }}>
              <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,transparent,#c9a45c)" }} />
              <span style={{ color: GOLD }}>✦</span>
              <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,#c9a45c,transparent)" }} />
            </div>
            <p style={{ color: "rgba(242,232,213,.6)", fontSize: 16, marginTop: 14 }}>Tarifas claras, sin sorpresas</p>
          </div>
          {isMobile ? (
            /* Móvil: tarjetas apiladas compactas (icono · nombre+desc · precio) */
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {services.map((s) => (
                <a key={s.name} href={WA_LINK} target="_blank" rel="noopener noreferrer" className="svc-card" style={{ background: "#1a1a1a", border: "1px solid rgba(201,164,92,.28)", borderRadius: 4, padding: "16px 16px", display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
                  <span style={{ width: 44, height: 44, border: "1px solid rgba(201,164,92,.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, flex: "none" }}>{s.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 17, fontWeight: 600, lineHeight: 1.2 }}>{s.name}</h3>
                    <p style={{ color: "rgba(242,232,213,.6)", fontSize: 12.5, lineHeight: 1.45, marginTop: 4 }}>{s.desc}</p>
                  </div>
                  <span style={{ fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 26, lineHeight: 1, whiteSpace: "nowrap", flex: "none" }}>{s.price}</span>
                </a>
              ))}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 22 }}>
              {services.map((s) => (
                <div key={s.name} data-reveal className="svc-card" style={{ background: "#1a1a1a", border: "1px solid rgba(201,164,92,.28)", borderRadius: 4, padding: "34px 30px", display: "flex", flexDirection: "column", position: "relative" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 18 }}>
                    <span style={{ width: 52, height: 52, border: "1px solid rgba(201,164,92,.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, flex: "none" }}>{s.icon}</span>
                    <span style={{ fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 34, lineHeight: 1, whiteSpace: "nowrap" }}>{s.price}</span>
                  </div>
                  <h3 style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 23, fontWeight: 600, marginBottom: 10 }}>{s.name}</h3>
                  <p style={{ color: "rgba(242,232,213,.62)", fontSize: 14.5, lineHeight: 1.6, flex: 1 }}>{s.desc}</p>
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-outline-sm" style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, border: "1px solid rgba(201,164,92,.5)", color: GOLD, padding: 12, borderRadius: 3, fontWeight: 700, fontSize: 13, letterSpacing: ".05em", textDecoration: "none" }}>RESERVAR</a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ SOBRE NOSOTROS ============ */}
      <section id="nosotros" className="sec-pad" style={{ background: "#1a1a1a", padding: "100px 40px", scrollMarginTop: 72 }}>
        <div className="two-col" style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 64, alignItems: "center" }}>
          <div data-reveal style={{ width: "46%", position: "relative" }}>
            <div style={{ position: "relative", aspectRatio: "4 / 5", background: "radial-gradient(120% 90% at 40% 30%, #2a2018, #0e0e0e)", borderRadius: 4, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,.55)" }}>
              <div style={{ position: "absolute", inset: 16, border: "1px solid rgba(201,164,92,.35)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, color: "rgba(242,232,213,.4)" }}>
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(201,164,92,.6)" strokeWidth="1.3"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="8.5" y1="7.7" x2="20" y2="16" /><line x1="8.5" y1="16.3" x2="20" y2="8" /></svg>
                <div style={{ fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", textAlign: "center", padding: "0 20px" }}>Imagen · barbero principal trabajando<br /><span style={{ opacity: .6 }}>(blanco y negro, tinte cálido)</span></div>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: -22, right: -18, background: "#0e0e0e", border: `1px solid ${GOLD}`, borderRadius: 4, padding: "16px 22px", textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,.5)" }}>
              <div style={{ fontFamily: FF_PLAY, color: GOLD, fontSize: 34, fontWeight: 800, lineHeight: 1 }}>40</div>
              <div style={{ fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(242,232,213,.7)", marginTop: 3 }}>años de historia</div>
            </div>
          </div>
          <div data-reveal style={{ width: "54%" }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 14 }}>DESDE 1985</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, color: "#f2e8d5", fontSize: "clamp(30px,4vw,46px)", lineHeight: 1.08 }}>Tres generaciones cortando pelo en Córdoba</h2>
            <p style={{ color: "rgba(242,232,213,.66)", fontSize: 16, lineHeight: 1.75, marginTop: 22 }}>Lo que empezó como una pequeña barbería de barrio es hoy un referente del oficio en el centro de la ciudad. Mantenemos las herramientas tradicionales —la navaja, la brocha, la toalla caliente— y la pasión por el detalle que heredamos de nuestros mayores. Cada cliente, una conversación; cada corte, una atención personalizada.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px", marginTop: 28 }}>
              {["Maestros barberos certificados", "Productos premium", "Ambiente único", "Cita reservada, sin esperas"].map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "#f2e8d5" }}><span style={{ color: GOLD, fontWeight: 700 }}>✓</span> {f}</div>
              ))}
            </div>
            <div style={{ marginTop: 34, borderLeft: `2px solid ${GOLD}`, paddingLeft: 22 }}>
              <div style={{ fontFamily: FF_PINYON, color: GOLD, fontSize: 32, lineHeight: 1.2 }}>Donde un corte es algo más que un corte</div>
              <div style={{ fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(242,232,213,.6)", marginTop: 8 }}>— Equipo de El Ejemplo</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ GALERÍA ============ */}
      <section id="galeria" className="sec-pad" style={{ background: "#0e0e0e", padding: "100px 40px", scrollMarginTop: 72 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div data-reveal style={{ textAlign: "center", marginBottom: 50 }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 10 }}>GALERÍA</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, color: "#f2e8d5", fontSize: "clamp(32px,4.6vw,52px)", lineHeight: 1.04 }}>Cortes que hablan por nosotros</h2>
          </div>
          {isMobile ? (
            /* Móvil: carrusel automático cada 3s + manual */
            <div>
              <div style={{ position: "relative", borderRadius: 3, overflow: "hidden", border: "1px solid rgba(201,164,92,.22)" }}>
                <div style={{ display: "flex", transform: `translateX(-${galIdx * 100}%)`, transition: "transform .5s ease" }}>
                  {galHeights.map((_, i) => (
                    <div key={i} onClick={() => setLightbox(i)} style={{ flex: "0 0 100%", position: "relative", cursor: "pointer", height: 360, background: "radial-gradient(120% 100% at 40% 20%, #241c15, #0e0e0e)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ color: "rgba(242,232,213,.32)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                        <span>{galIcons[i]}</span>
                        <span style={{ fontSize: 10.5, letterSpacing: ".12em", textTransform: "uppercase" }}>Foto {i + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={galPrev} aria-label="Foto anterior" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 42, height: 42, borderRadius: "50%", border: `1px solid ${GOLD}`, background: "rgba(14,14,14,.65)", color: GOLD, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
                <button onClick={galNext} aria-label="Foto siguiente" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", width: 42, height: 42, borderRadius: "50%", border: `1px solid ${GOLD}`, background: "rgba(14,14,14,.65)", color: GOLD, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 7, marginTop: 16 }}>
                {galHeights.map((_, i) => (
                  <button key={i} onClick={() => setGalIdx(i)} aria-label={`Ir a la foto ${i + 1}`} style={{ width: i === galIdx ? 20 : 7, height: 7, borderRadius: 4, border: "none", padding: 0, cursor: "pointer", background: i === galIdx ? GOLD : "rgba(201,164,92,.3)", transition: "width .3s ease, background .3s ease" }} />
                ))}
              </div>
            </div>
          ) : (
            <div className="gallery-cols" style={{ columnCount: 4, columnGap: 18 }}>
              {galHeights.map((h, i) => (
                <div key={i} data-reveal className="gal-item" onClick={() => setLightbox(i)} style={{ breakInside: "avoid", marginBottom: 18, position: "relative", border: "1px solid rgba(201,164,92,.22)", borderRadius: 3, overflow: "hidden", cursor: "pointer", height: h, background: "radial-gradient(120% 100% at 40% 20%, #241c15, #0e0e0e)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ color: "rgba(242,232,213,.32)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <span>{galIcons[i]}</span>
                    <span style={{ fontSize: 10.5, letterSpacing: ".12em", textTransform: "uppercase" }}>Foto {i + 1}</span>
                  </div>
                  <div className="gal-overlay" style={{ position: "absolute", inset: 0, background: "rgba(201,164,92,0)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0 }}>
                    <span style={{ width: 44, height: 44, borderRadius: "50%", border: `1px solid ${GOLD}`, background: "rgba(14,14,14,.6)", color: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>⤢</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ PROCESO DE RESERVA ============ */}
      <section className="sec-pad" style={{ background: "#1a1a1a", padding: "100px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 30, right: 40, fontFamily: FF_PLAY, fontWeight: 900, fontSize: 280, color: "rgba(201,164,92,.04)", lineHeight: 1, pointerEvents: "none" }}>E</div>
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <div data-reveal style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 10 }}>SIN LLAMADAS, SIN ESPERAS</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, color: "#f2e8d5", fontSize: "clamp(32px,4.6vw,52px)" }}>Reservar es así de fácil</h2>
          </div>
          <div data-reveal style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, margin: "0 auto 50px", fontSize: 13, color: GOLD, border: "1px solid rgba(201,164,92,.4)", background: "rgba(201,164,92,.06)", padding: "9px 18px", borderRadius: 30, width: "max-content", maxWidth: "100%" }}>
            <span style={{ position: "relative", width: 8, height: 8 }}><span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#5cc97a" }} /></span>
            Te atiende nuestro <strong style={{ color: "#f2e8d5", fontWeight: 700 }}>asistente con IA</strong> · disponible 24/7
          </div>
          <div className="proc-row" style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
            {[
              { n: 1, title: "Escríbenos por WhatsApp", text: "Nuestro asistente te responde al momento, 24/7." },
              { n: 2, title: "Elige día y hora", text: "Te mostramos los huecos libres de los próximos días." },
              { n: 3, title: "Listo, te esperamos", text: "Recibirás recordatorio el día anterior. Sin llamadas, sin esperas." },
            ].map((step, i) => (
              <ProcStep key={step.n} step={step} showLine={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIOS ============ */}
      <section className="sec-pad" style={{ background: "#0e0e0e", padding: isMobile ? "64px 22px" : "100px 40px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div data-reveal style={{ textAlign: "center", marginBottom: isMobile ? 34 : 50 }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 10 }}>RESEÑAS</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, color: "#f2e8d5", fontSize: "clamp(32px,4.6vw,52px)" }}>Lo que dicen nuestros clientes</h2>
          </div>
          {isMobile ? (
            /* Móvil: reseñas compactas apiladas */
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {testimonials.map((t) => (
                <div key={t.name} style={{ background: "#1a1a1a", border: "1px solid rgba(201,164,92,.28)", borderRadius: 4, padding: "16px 16px", display: "flex", gap: 13 }}>
                  <span style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(201,164,92,.12)", border: "1px solid rgba(201,164,92,.5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 15, flex: "none" }}>{t.initials}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                      <div style={{ color: "#f2e8d5", fontWeight: 600, fontSize: 14 }}>{t.name} <span style={{ color: "rgba(242,232,213,.5)", fontWeight: 400, fontSize: 12 }}>· {t.area}</span></div>
                      <span style={{ color: GOLD, letterSpacing: ".08em", fontSize: 11, flex: "none" }}>★★★★★</span>
                    </div>
                    <p style={{ color: "rgba(242,232,213,.74)", fontSize: 13, lineHeight: 1.5, fontStyle: "italic", marginTop: 5 }}>&quot;{t.text}&quot;</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 22 }}>
              {testimonials.map((t) => (
                <div key={t.name} data-reveal style={{ background: "#1a1a1a", border: "1px solid rgba(201,164,92,.28)", borderRadius: 4, padding: "32px 28px", display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                    <span style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(201,164,92,.12)", border: "1px solid rgba(201,164,92,.5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 18, flex: "none" }}>{t.initials}</span>
                    <div>
                      <div style={{ color: "#f2e8d5", fontWeight: 600, fontSize: 15 }}>{t.name}</div>
                      <div style={{ color: "rgba(242,232,213,.5)", fontSize: 12.5 }}>{t.area}</div>
                    </div>
                  </div>
                  <div style={{ color: GOLD, letterSpacing: ".14em", fontSize: 14, marginBottom: 14 }}>★★★★★</div>
                  <p style={{ color: "rgba(242,232,213,.78)", fontSize: 15, lineHeight: 1.7, fontStyle: "italic" }}>&quot;{t.text}&quot;</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ UBICACIÓN Y HORARIO ============ */}
      <section id="contacto" className="sec-pad" style={{ background: "#1a1a1a", padding: "100px 40px", scrollMarginTop: 72 }}>
        <div className="two-col" style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 48, alignItems: "stretch" }}>
          <div data-reveal style={{ width: "52%", position: "relative", minHeight: 420, borderRadius: 4, overflow: "hidden", border: "1px solid rgba(201,164,92,.3)", background: "#10130f" }}>
            <div style={{ position: "absolute", inset: 0, background: "#0c0f0b" }} />
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,164,92,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(201,164,92,.06) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
            <div style={{ position: "absolute", top: 0, bottom: 0, left: "30%", width: 14, background: "rgba(60,40,23,.5)", transform: "skewX(-12deg)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: "55%", height: 18, background: "rgba(60,40,23,.5)", transform: "skewY(4deg)" }} />
            <div style={{ position: "absolute", top: 0, bottom: 0, left: "68%", width: 8, background: "rgba(201,164,92,.12)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: "30%", height: 6, background: "rgba(201,164,92,.10)" }} />
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-100%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ background: "#0e0e0e", border: `1px solid ${GOLD}`, color: GOLD, fontSize: 11, letterSpacing: ".08em", padding: "5px 11px", borderRadius: 3, whiteSpace: "nowrap", marginBottom: 8, fontWeight: 600 }}>El Ejemplo</div>
              <svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 0C8 0 1 7 1 16c0 11 16 28 16 28s16-17 16-28C33 7 26 0 17 0z" fill={GOLD} /><circle cx="17" cy="16" r="6" fill="#0e0e0e" /></svg>
            </div>
            <div style={{ position: "absolute", bottom: 14, left: 14, fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(242,232,213,.4)" }}>Centro de Córdoba</div>
          </div>
          <div data-reveal style={{ width: "48%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 20, letterSpacing: ".28em", marginBottom: 12 }}>VISÍTANOS</div>
            <h2 style={{ fontFamily: FF_PLAY, fontWeight: 800, color: "#f2e8d5", fontSize: "clamp(30px,4vw,46px)", lineHeight: 1.06 }}>Dónde encontrarnos</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 20, color: "rgba(242,232,213,.8)", fontSize: 16 }}><span style={{ color: GOLD }}>📍</span> Calle Ejemplo 12, 14001 Córdoba</div>
            <div style={{ marginTop: 26, borderTop: "1px solid rgba(201,164,92,.25)" }}>
              {[
                { d: "Lunes a Viernes", h: "10:00 – 20:00", muted: false },
                { d: "Sábado", h: "10:00 – 14:00", muted: false },
                { d: "Domingo", h: "Cerrado", muted: true },
              ].map((row) => (
                <div key={row.d} style={{ display: "flex", justifyContent: "space-between", padding: "13px 2px", borderBottom: "1px solid rgba(201,164,92,.18)" }}>
                  <span style={{ color: "rgba(242,232,213,.75)", fontSize: 14.5 }}>{row.d}</span>
                  <span style={{ color: row.muted ? "rgba(242,232,213,.45)" : "#f2e8d5", fontWeight: 600, fontSize: 14.5 }}>{row.h}</span>
                </div>
              ))}
            </div>
            <a href="https://maps.google.com/?q=Córdoba+España" target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ marginTop: 26, alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 9, background: GOLD, color: "#0e0e0e", padding: "15px 26px", borderRadius: 3, fontWeight: 700, fontSize: 13.5, letterSpacing: ".05em", textDecoration: "none" }}>Cómo llegar →</a>
            <div style={{ display: "flex", gap: 26, marginTop: 24, flexWrap: "wrap", fontSize: 14, color: "rgba(242,232,213,.75)" }}>
              <a href="tel:611434736" style={{ color: "rgba(242,232,213,.75)", textDecoration: "none", display: "flex", alignItems: "center", gap: 7 }}><span style={{ color: GOLD }}>✆</span> 611 43 47 36</a>
              <a href="mailto:hola@barberiaelejemplo.es" style={{ color: "rgba(242,232,213,.75)", textDecoration: "none", display: "flex", alignItems: "center", gap: 7 }}><span style={{ color: GOLD }}>✉</span> hola@barberiaelejemplo.es</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="sec-pad" style={{ position: "relative", padding: "120px 40px", textAlign: "center", overflow: "hidden", background: "linear-gradient(0deg,#0e0e0e,#1a1512)" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 120% at 50% 30%, rgba(201,164,92,.12), transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, opacity: .5, background: "repeating-linear-gradient(135deg, rgba(255,255,255,.012) 0 2px, transparent 2px 4px)", pointerEvents: "none" }} />
        <div data-reveal style={{ position: "relative", maxWidth: 760, margin: "0 auto" }}>
          <div style={{ color: GOLD, fontSize: 22, marginBottom: 18 }}>✂ ✦ ✂</div>
          <h2 style={{ fontFamily: FF_PLAY, fontWeight: 900, textTransform: "uppercase", color: "#f2e8d5", fontSize: "clamp(38px,6vw,68px)", lineHeight: 1.0 }}>Tu próximo corte te espera</h2>
          <p style={{ color: "rgba(242,232,213,.7)", fontSize: 18, marginTop: 20 }}>Reserva ahora por WhatsApp y olvídate de las llamadas</p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary-lg" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: GOLD, color: "#0e0e0e", padding: "21px 44px", borderRadius: 4, fontWeight: 800, fontSize: 17, letterSpacing: ".05em", textDecoration: "none", marginTop: 36, boxShadow: "0 12px 40px rgba(201,164,92,.3)" }}>
            <WhatsApp size={22} fill="#0e0e0e" />
            RESERVAR POR WHATSAPP →
          </a>
          <div style={{ color: "rgba(242,232,213,.5)", fontSize: 13, marginTop: 16 }}>Respuesta inmediata · Sin compromiso</div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="sec-pad" style={{ background: "#0a0908", padding: isMobile ? "56px 22px 32px" : "70px 40px 36px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1.6fr 1fr 1fr 1.4fr", gap: isMobile ? "34px 24px" : 44 }}>
          <div style={isMobile ? { gridColumn: "1 / -1" } : undefined}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
              <span style={{ width: 38, height: 38, border: `1.5px solid ${GOLD}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FF_PLAY, fontWeight: 700, color: GOLD, fontSize: 20 }}>E</span>
              <span style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 18 }}>Barbería El Ejemplo</span>
            </div>
            <p style={{ color: "rgba(242,232,213,.55)", fontSize: 14, lineHeight: 1.7, maxWidth: 300 }}>El arte clásico de la barbería en el centro de Córdoba. Tres generaciones de oficio, navaja y toalla caliente.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <a href="#" className="social" style={{ width: 38, height: 38, border: "1px solid rgba(201,164,92,.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, textDecoration: "none" }} aria-label="Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.3.07 1.69.07 4.9s0 3.6-.07 4.9c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.3.06-1.69.07-4.9.07s-3.6 0-4.9-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71C3.21 8.48 3.2 8.85 3.2 12s.01 3.52.07 4.76c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.9-.19-1.39-.32-1.71a2.85 2.85 0 00-.69-1.06 2.85 2.85 0 00-1.06-.69c-.32-.13-.81-.28-1.71-.32C15.52 4.01 15.15 4 12 4zm0 3.06A4.94 4.94 0 1012 17a4.94 4.94 0 000-9.88zm0 8.15A3.21 3.21 0 1112 8.79a3.21 3.21 0 010 6.42zm6.29-8.35a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z" /></svg>
              </a>
              <a href="#" className="social" style={{ width: 38, height: 38, border: "1px solid rgba(201,164,92,.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, textDecoration: "none" }} aria-label="Facebook">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" /></svg>
              </a>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 16, letterSpacing: ".2em", marginBottom: 18 }}>NAVEGACIÓN</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 14 }}>
              {navItems.map((n) => (
                <a key={n.href} href={n.href} style={{ color: "rgba(242,232,213,.6)", textDecoration: "none" }}>{n.label}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 16, letterSpacing: ".2em", marginBottom: 18 }}>SERVICIOS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 14, color: "rgba(242,232,213,.6)" }}>
              <span>Corte clásico</span><span>Corte + barba</span><span>Afeitado tradicional</span><span>Arreglo de barba</span><span>Ritual Premium</span>
            </div>
          </div>
          <div style={isMobile ? { gridColumn: "1 / -1" } : undefined}>
            <div style={{ fontFamily: FF_BEBAS, color: GOLD, fontSize: 16, letterSpacing: ".2em", marginBottom: 18 }}>CONTACTO</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 14, color: "rgba(242,232,213,.6)" }}>
              <span>📍 Calle Ejemplo 12, 14001 Córdoba</span>
              <a href="tel:611434736" style={{ color: "rgba(242,232,213,.6)", textDecoration: "none" }}>✆ 611 43 47 36</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(242,232,213,.6)", textDecoration: "none" }}>💬 WhatsApp</a>
              <a href="mailto:hola@barberiaelejemplo.es" style={{ color: "rgba(242,232,213,.6)", textDecoration: "none" }}>✉ hola@barberiaelejemplo.es</a>
              <span>🕑 L–V 10–20 · S 10–14</span>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1180, margin: "44px auto 0", paddingTop: 24, borderTop: "1px solid rgba(201,164,92,.2)", display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, textAlign: isMobile ? "center" : "left" }}>
          <div style={{ fontSize: 12.5, color: "rgba(242,232,213,.4)" }}>© 2026 Barbería El Ejemplo · Córdoba, España. Todos los derechos reservados.</div>
          <div style={{ fontSize: 12.5, color: "rgba(242,232,213,.4)" }}>Hecho con oficio ✂</div>
        </div>
      </footer>

      {/* ============ FLOATING WHATSAPP + NOTIFICACIÓN ============ */}
      {waPopup && (
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          style={{ position: "fixed", bottom: 98, right: 26, zIndex: 56, width: "min(280px,calc(100vw - 52px))", background: "#fff", color: "#0e0e0e", borderRadius: 14, borderBottomRightRadius: 4, padding: "14px 16px", boxShadow: "0 12px 34px rgba(0,0,0,.45)", textDecoration: "none", display: "flex", gap: 12, alignItems: "flex-start", animation: "waPopIn .4s ease both" }}
        >
          <span style={{ width: 38, height: 38, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <WhatsApp size={22} fill="#fff" />
          </span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontWeight: 700, fontSize: 14, color: "#0e0e0e" }}>Barbería El Ejemplo</span>
            <span style={{ display: "block", fontSize: 13, lineHeight: 1.45, color: "#444", marginTop: 2 }}>¿Te toca pelarte? ✂️ Reserva tu cita en 30 segundos.</span>
          </span>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setWaPopup(false); }}
            aria-label="Cerrar notificación"
            style={{ position: "absolute", top: 6, right: 8, background: "transparent", border: "none", color: "#999", fontSize: 18, lineHeight: 1, cursor: "pointer", padding: 2 }}
          >
            ×
          </button>
        </a>
      )}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="fab" aria-label="Reservar por WhatsApp" style={{ position: "fixed", bottom: 26, right: 26, zIndex: 55, width: 60, height: 60, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(37,211,102,.45)", animation: "floatpulse 2.6s ease-in-out infinite" }}>
        <WhatsApp size={32} fill="#fff" />
      </a>

      {/* ============ LIGHTBOX ============ */}
      {lightbox !== null && (
        <div onClick={closeLightbox} style={{ position: "fixed", inset: 0, zIndex: 70, background: "rgba(8,7,6,.94)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
          <button onClick={closeLightbox} aria-label="Cerrar" style={{ position: "absolute", top: 24, right: 30, background: "transparent", border: "none", color: GOLD, fontSize: 34, cursor: "pointer", lineHeight: 1 }}>×</button>
          <button onClick={prevLightbox} aria-label="Anterior" style={{ position: "absolute", left: 24, top: "50%", transform: "translateY(-50%)", width: 50, height: 50, borderRadius: "50%", border: "1px solid rgba(201,164,92,.5)", background: "rgba(14,14,14,.6)", color: GOLD, fontSize: 22, cursor: "pointer" }}>‹</button>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "min(620px,90vw)", aspectRatio: "4 / 5", border: `1px solid ${GOLD}`, borderRadius: 4, background: "radial-gradient(120% 100% at 40% 20%, #241c15, #0e0e0e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, color: "rgba(242,232,213,.45)" }}>
            <span style={{ fontSize: 54, color: "rgba(201,164,92,.6)" }}>✂</span>
            <div style={{ fontSize: 13, letterSpacing: ".14em", textTransform: "uppercase" }}>Foto {lightbox + 1} · Galería de trabajos</div>
            <div style={{ fontSize: 11, opacity: .6 }}>(reemplazar por foto editorial real)</div>
          </div>
          <button onClick={nextLightbox} aria-label="Siguiente" style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", width: 50, height: 50, borderRadius: "50%", border: "1px solid rgba(201,164,92,.5)", background: "rgba(14,14,14,.6)", color: GOLD, fontSize: 22, cursor: "pointer" }}>›</button>
        </div>
      )}
    </div>
  );
}

/* ===== Proceso step (with connecting line) ===== */
function ProcStep({ step, showLine }: { step: { n: number; title: string; text: string }; showLine: boolean }) {
  const lineStyle: CSSProperties = { flex: "none", width: 90, height: 1, background: "linear-gradient(90deg,rgba(201,164,92,.2),#c9a45c,rgba(201,164,92,.2))", marginTop: 32 };
  return (
    <>
      <div data-reveal style={{ flex: 1, textAlign: "center", padding: "0 22px" }}>
        <div style={{ fontFamily: FF_PLAY, fontWeight: 800, color: GOLD, fontSize: 64, lineHeight: 1 }}>{step.n}</div>
        <h3 style={{ fontFamily: FF_PLAY, color: "#f2e8d5", fontSize: 21, marginTop: 14 }}>{step.title}</h3>
        <p style={{ color: "rgba(242,232,213,.62)", fontSize: 14.5, lineHeight: 1.6, marginTop: 10 }}>{step.text}</p>
      </div>
      {showLine && <div className="proc-line" style={lineStyle} />}
    </>
  );
}
