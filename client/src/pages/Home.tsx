/**
 * DESIGN PHILOSOPHY: Mexican Modernism (Barragán-inspired)
 * Color: Terracotta (#C4622D) + Deep Navy (#0B1F3A) + Warm Linen (#FAF6F0)
 * Typography: Fraunces (display) + Sora (body)
 * Layout: Asymmetric, diagonal accents, generous whitespace
 */

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  Linkedin,
  TrendingUp,
  Users,
  Target,
  FileText,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Building2,
  Megaphone,
  Zap,
  ShieldCheck,
  RefreshCw,
  BadgeDollarSign,
  HeartPulse,
} from "lucide-react";

// ─── Intersection Observer hook for scroll animations ───────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Stat card ───────────────────────────────────────────────────────────────
function StatCard({ value, label }: { value: string; label: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <div className="text-4xl lg:text-5xl font-bold text-[#C4622D] mb-2" style={{ fontFamily: "'Fraunces', serif" }}>
        {value}
      </div>
      <div className="text-sm text-[#FAF6F0]/70 uppercase tracking-widest">{label}</div>
    </div>
  );
}

// ─── Pillar card ─────────────────────────────────────────────────────────────
function PillarCard({
  number, icon: Icon, title, description, delay,
}: {
  number: string; icon: React.ElementType; title: string; description: string; delay: number;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`relative bg-white border border-[#E8E0D5] p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-1 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="absolute top-6 right-6 text-6xl font-black text-[#FAF6F0]" style={{ fontFamily: "'Fraunces', serif", lineHeight: 1 }}>
        {number}
      </div>
      <div className="w-12 h-12 bg-[#C4622D]/10 flex items-center justify-center mb-5">
        <Icon className="w-6 h-6 text-[#C4622D]" />
      </div>
      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
        {title}
      </h3>
      <p className="text-[#4A5568] text-sm leading-relaxed">{description}</p>
    </div>
  );
}

// ─── Deliverable row ─────────────────────────────────────────────────────────
function DeliverableRow({
  num, title, description, delay,
}: {
  num: number; title: string; description: string; delay: number;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`flex gap-4 py-4 border-b border-[#E8E0D5] last:border-0 transition-all duration-600 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C4622D] flex items-center justify-center text-white text-xs font-bold">
        {num}
      </div>
      <div>
        <div className="font-semibold text-[#0B1F3A] text-sm">{title}</div>
        <div className="text-[#4A5568] text-xs mt-0.5 leading-relaxed">{description}</div>
      </div>
    </div>
  );
}

// ─── Week block ───────────────────────────────────────────────────────────────
function WeekBlock({
  week, label, color, deliverables, delay,
}: {
  week: string; label: string; color: string; deliverables: { num: number; title: string; description: string }[]; delay: number;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className={`${color} text-white px-4 py-3 mb-0`}>
        <div className="text-xs uppercase tracking-widest opacity-80">{week}</div>
        <div className="font-bold text-base" style={{ fontFamily: "'Fraunces', serif" }}>{label}</div>
      </div>
      <div className="bg-white border border-[#E8E0D5] border-t-0 px-4 py-2">
        {deliverables.map((d, i) => (
          <DeliverableRow key={d.num} {...d} delay={i * 60} />
        ))}
      </div>
    </div>
  );
}

// ─── Lead Capture Form ───────────────────────────────────────────────────────
function LeadForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", size: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.company || !form.email || !form.size) {
      toast.error("Por favor completa todos los campos.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("¡Gracias! Nos pondremos en contacto pronto.");
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-[#C4622D] mb-4" />
        <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2" style={{ fontFamily: "'Fraunces', serif" }}>
          ¡Solicitud recibida!
        </h3>
        <p className="text-[#4A5568] text-sm max-w-xs">
          El equipo de Wasilda revisará tu información y te contactará en menos de 24 horas.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider mb-1.5">
          Nombre completo
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Ej. María González"
          className="w-full px-4 py-3 border border-[#E8E0D5] bg-[#FAF6F0] text-[#0B1F3A] text-sm focus:outline-none focus:border-[#C4622D] focus:ring-1 focus:ring-[#C4622D] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider mb-1.5">
          Empresa
        </label>
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Nombre de tu empresa"
          className="w-full px-4 py-3 border border-[#E8E0D5] bg-[#FAF6F0] text-[#0B1F3A] text-sm focus:outline-none focus:border-[#C4622D] focus:ring-1 focus:ring-[#C4622D] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider mb-1.5">
          Correo corporativo
        </label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="tu@empresa.com"
          className="w-full px-4 py-3 border border-[#E8E0D5] bg-[#FAF6F0] text-[#0B1F3A] text-sm focus:outline-none focus:border-[#C4622D] focus:ring-1 focus:ring-[#C4622D] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider mb-1.5">
          Tamaño de empresa
        </label>
        <select
          name="size"
          value={form.size}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-[#E8E0D5] bg-[#FAF6F0] text-[#0B1F3A] text-sm focus:outline-none focus:border-[#C4622D] focus:ring-1 focus:ring-[#C4622D] transition-colors appearance-none"
        >
          <option value="">Selecciona una opción</option>
          <option value="10-50">10 – 50 empleados</option>
          <option value="51-200">51 – 200 empleados</option>
          <option value="201-500">201 – 500 empleados</option>
          <option value="500+">Más de 500 empleados</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#C4622D] text-white py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#a8501f] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
        ) : (
          <>Solicitar Scorecard NOM-035 Gratis <ArrowRight className="w-4 h-4" /></>
        )}
      </button>
      <p className="text-center text-xs text-[#4A5568]">
        Sin spam. Solo el recurso y una llamada de diagnóstico si lo deseas.
      </p>
    </form>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0]" style={{ fontFamily: "'Sora', sans-serif" }}>

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0B1F3A]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#C4622D] flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold text-sm tracking-wide">Wasilda × Karan</span>
          </div>
          <button
            onClick={scrollToForm}
            className="hidden md:flex items-center gap-2 bg-[#C4622D] text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-[#a8501f] transition-colors"
          >
            Solicitar Scorecard <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663533662350/RfQ4Ehd6ZycTp76NsJ6VbX/karan-hero-bg-HupvttVkjCGbjt67VwFHtd.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0B1F3A]/75" />
        {/* Terracotta diagonal accent */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-[#C4622D]" style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-40 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline */}
          <div>
            <div className="flex items-center gap-2 mb-6 animate-fade-in">
              <div className="w-8 h-0.5 bg-[#C4622D]" />
              <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">Estrategia de Generación de Leads</span>
            </div>
            <h1
              className="text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-6 animate-fade-up"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Convierte LinkedIn en tu<br />
              <em className="text-[#C4622D] not-italic">máquina de leads</em>
            </h1>
            <p className="text-[#FAF6F0]/80 text-lg leading-relaxed mb-8 max-w-lg animate-fade-up delay-200">
              Una estrategia de 30 días diseñada por Wasilda para posicionar a Karan Consulting Group como la consultora de bienestar corporativo de referencia en México.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
              <button
                onClick={scrollToForm}
                className="flex items-center justify-center gap-2 bg-[#C4622D] text-white px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-[#a8501f] active:scale-[0.97] transition-all duration-200"
              >
                Solicitar Scorecard NOM-035 <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById("diagnostico")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
              >
                Ver la estrategia <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: stat cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-up delay-400">
            {[
              { value: "$1.5B", label: "Mercado wellness MX 2034" },
              { value: "5.78%", label: "CAGR proyectado" },
              { value: "2,200h", label: "Horas trabajadas al año" },
              { value: "40%", label: "Más respuestas con InMail personalizado" },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-center">
                <div className="text-3xl font-black text-[#C4622D] mb-1" style={{ fontFamily: "'Fraunces', serif" }}>{s.value}</div>
                <div className="text-white/70 text-xs uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIAGNOSTICO ── */}
      <section id="diagnostico" className="py-24 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-[#C4622D]" />
                <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">01 — Diagnóstico</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                El problema con la presencia actual de Karan
              </h2>
              <p className="text-[#FAF6F0]/70 leading-relaxed mb-8">
                Karan tiene un negocio sólido con 113,000 asegurados y 380 MDP reembolsados. Pero su presencia en LinkedIn no refleja esa fortaleza. El resultado: oportunidades de negocio que se pierden cada semana.
              </p>
              <div className="space-y-4">
                {[
                  { label: "Seguidores en LinkedIn", current: "990", potential: "10,000+", icon: Users },
                  { label: "Engagement promedio por post", current: "1–4 reacciones", potential: "50–200+", icon: TrendingUp },
                  { label: "Leads generados por LinkedIn", current: "Casi ninguno", potential: "15–30/mes", icon: Target },
                ].map(({ label, current, potential, icon: Icon }) => (
                  <div key={label} className="bg-white/5 border border-white/10 p-4 flex items-center gap-4">
                    <Icon className="w-5 h-5 text-[#C4622D] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-white/60 text-xs uppercase tracking-wider mb-1">{label}</div>
                      <div className="flex items-center gap-3">
                        <span className="text-white/40 text-sm line-through">{current}</span>
                        <ArrowRight className="w-3 h-3 text-[#C4622D]" />
                        <span className="text-[#C4622D] font-semibold text-sm">{potential}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-[#C4622D]" />
                <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">El comprador B2B en México 2026</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Los Directores de RRHH enfrentan 3 presiones urgentes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Building2,
                    title: "Cumplimiento NOM-035",
                    desc: "Las regulaciones exigen gestión activa de riesgos psicosociales. Las empresas que no actúan están expuestas a multas y demandas.",
                  },
                  {
                    icon: Users,
                    title: "Crisis de retención",
                    desc: "El trabajo híbrido convirtió al 'salario emocional' en el diferenciador #1 para retener talento. Los beneficios genéricos ya no funcionan.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Costo del burnout",
                    desc: "México lidera en horas trabajadas (2,200/año). El burnout le cuesta a las empresas ~$40M USD anuales en productividad perdida.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 p-4 bg-white/5 border border-white/10">
                    <div className="w-10 h-10 bg-[#C4622D]/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#C4622D]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm mb-1">{title}</div>
                      <div className="text-white/60 text-xs leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEGURO COLECTIVO ── */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-[#C4622D]" />
                <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">Producto Estrella</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Seguro Colectivo de Vida y Gastos Médicos Mayores
              </h2>
              <p className="text-[#4A5568] leading-relaxed mb-6">
                El producto de mayor rentabilidad y recurrencia de Karan. Los <strong>113,000 asegurados</strong> y los <strong>380 MDP reembolsados</strong> son, en su gran mayoría, el resultado de este producto. Según la AMIS, el <strong>68.6% de todos los asegurados de gastos médicos en México</strong> están bajo pólizas colectivas —no individuales.
              </p>
              <p className="text-[#4A5568] leading-relaxed">
                Es estratégicamente superior a los demás productos porque genera <strong>ingresos recurrentes anuales</strong>, crea una relación de largo plazo que facilita la venta cruzada de wellness y consultoría RRHH, y el ticket promedio por empresa es el más alto del portafolio.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BadgeDollarSign, title: "Deducible de impuestos", desc: "Las primas son 100% deducibles como gasto de nómina, reduciendo el costo real para la empresa." },
                { icon: Users, title: "Precio por volumen", desc: "Una sola póliza para todo el personal. Costo por asegurado significativamente menor que pólizas individuales." },
                { icon: HeartPulse, title: "Retención de talento", desc: "El seguro médico privado es el beneficio #1 que los empleados valoran por encima del salario base." },
                { icon: ShieldCheck, title: "Complemento al IMSS", desc: "Elimina tiempos de espera y cobertura limitada del IMSS. Protege la productividad del equipo." },
              ].map(({ icon: Icon, title, desc }, i) => {
                const { ref, inView } = useInView();
                return (
                  <div
                    key={title}
                    ref={ref}
                    style={{ transitionDelay: `${i * 100}ms` }}
                    className={`bg-white border border-[#E8E0D5] p-5 transition-all duration-700 hover:shadow-md ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  >
                    <div className="w-9 h-9 bg-[#C4622D]/10 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-[#C4622D]" />
                    </div>
                    <div className="font-bold text-[#0B1F3A] text-sm mb-1" style={{ fontFamily: "'Fraunces', serif" }}>{title}</div>
                    <div className="text-[#4A5568] text-xs leading-relaxed">{desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why it's the star product */}
          <div className="bg-[#0B1F3A] p-8 lg:p-10 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <RefreshCw className="w-4 h-4 text-[#C4622D]" />
              <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-widest">Por qué es el motor del negocio</span>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { num: "01", label: "Recurrencia anual", desc: "Renovación de póliza cada año. Ingresos predecibles y relación continua con el cliente." },
                { num: "02", label: "Puerta de entrada", desc: "El 80% de los clientes que contratan el seguro colectivo terminan adquiriendo Beneficios 360 o consultoría RRHH en los siguientes 12 meses." },
                { num: "03", label: "Ticket más alto", desc: "Una empresa de 100 empleados representa una prima anual de 6 a 15 veces mayor que cualquier otro servicio del portafolio." },
              ].map(({ num, label, desc }) => (
                <div key={num} className="border-l-2 border-[#C4622D] pl-5">
                  <div className="text-3xl font-black text-[#C4622D]/30 mb-1" style={{ fontFamily: "'Fraunces', serif" }}>{num}</div>
                  <div className="text-white font-semibold text-sm mb-2" style={{ fontFamily: "'Fraunces', serif" }}>{label}</div>
                  <div className="text-[#FAF6F0]/60 text-xs leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Content angles */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-[#C4622D]" />
              <span className="text-[#0B1F3A] text-xs font-semibold uppercase tracking-[0.2em]">Cómo posicionarlo en LinkedIn — no vendas el producto, vende el problema que resuelve</span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { tag: "Post de texto", headline: "¿Cuánto le cuesta a tu empresa que un empleado clave se enferme sin cobertura privada?", hook: "Lidera con un cálculo ilustrativo. Alto engagement entre CFOs y Directores de Operaciones." },
                { tag: "Carrusel PDF", headline: "3 errores que cometen las empresas al renovar su seguro colectivo", hook: "Formato de alto dwell time. Ideal para Semana 2 del calendario de contenido." },
                { tag: "Video corto", headline: "El IMSS no es suficiente: lo que tu equipo de 50+ personas necesita saber", hook: "Menos de 60 segundos. Alfredo Rojas como vocero. Directo a la cámara." },
                { tag: "Historia personal", headline: "Cómo una empresa de hospitalidad redujo su rotación 22% al mejorar su paquete de seguros", hook: "Caso de éxito real. El reto del cliente, no el pitch de Karan." },
              ].map(({ tag, headline, hook }, i) => {
                const { ref, inView } = useInView();
                return (
                  <div
                    key={tag}
                    ref={ref}
                    style={{ transitionDelay: `${i * 80}ms` }}
                    className={`bg-white border border-[#E8E0D5] p-5 transition-all duration-700 hover:shadow-md ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  >
                    <div className="inline-block bg-[#0B1F3A] text-white text-xs px-2 py-1 uppercase tracking-wider font-semibold mb-3">{tag}</div>
                    <div className="font-bold text-[#0B1F3A] text-sm mb-2 leading-snug" style={{ fontFamily: "'Fraunces', serif" }}>“{headline}”</div>
                    <div className="text-[#4A5568] text-xs leading-relaxed">{hook}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── ALGORITHM ── */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#C4622D]" />
              <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">02 — El Algoritmo</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
              Lo que funciona en LinkedIn en 2026
            </h2>
            <p className="text-[#4A5568] leading-relaxed">
              El algoritmo ya no premia las publicaciones corporativas genéricas. Prioriza el <em>dwell time</em> y las conversaciones genuinas. Aquí está la jerarquía de formatos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { format: "Document Posts", priority: "Alta", badge: "bg-[#C4622D]", icon: FileText, use: "Guías paso a paso como 'Cómo prepararte para una auditoría NOM-035'. Máximo dwell time." },
              { format: "Video Nativo Corto", priority: "Alta", badge: "bg-[#C4622D]", icon: Megaphone, use: "Menos de 60 segundos. Comentario ejecutivo de los socios sobre tendencias de RRHH." },
              { format: "Texto + Historia Personal", priority: "Media", badge: "bg-[#0B1F3A]", icon: Users, use: "Casos de éxito de clientes desde los perfiles de los socios. El reto, no el pitch." },
              { format: "Links Externos", priority: "Baja", badge: "bg-[#4A5568]", icon: Zap, use: "El algoritmo suprime posts que sacan al usuario de la plataforma. Los links van en comentarios." },
            ].map(({ format, priority, badge, icon: Icon, use }, i) => {
              const { ref, inView } = useInView();
              return (
                <div
                  key={format}
                  ref={ref}
                  style={{ transitionDelay: `${i * 100}ms` }}
                  className={`bg-white border border-[#E8E0D5] p-6 transition-all duration-700 hover:shadow-lg ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                >
                  <div className={`inline-flex items-center gap-1.5 ${badge} text-white text-xs px-2.5 py-1 mb-4 uppercase tracking-wider font-semibold`}>
                    <Icon className="w-3 h-3" />
                    {priority}
                  </div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2 text-sm" style={{ fontFamily: "'Fraunces', serif" }}>{format}</h4>
                  <p className="text-[#4A5568] text-xs leading-relaxed">{use}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── THREE PILLARS ── */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663533662350/RfQ4Ehd6ZycTp76NsJ6VbX/karan-pillars-bg-7MJeFe6t7b8rD3SzkFrnML.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0B1F3A]/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#C4622D]" />
              <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">03 — La Estrategia</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
              Los Tres Pilares de Generación de Leads
            </h2>
            <p className="text-[#FAF6F0]/70 leading-relaxed">
              Una estrategia que combina autoridad inbound con prospección outbound dirigida.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <PillarCard
              number="01"
              icon={Users}
              title="Thought Leadership de los Fundadores"
              description="Las personas compran a personas, no a logos. Marisol, Alma y Alfredo publican 2–3 veces por semana desde sus perfiles personales, con titulares orientados a resultados y contenido de alto valor para Directores de RRHH."
              delay={0}
            />
            <PillarCard
              number="02"
              icon={FileText}
              title='El Lead Magnet "Irresistible"'
              description="El Scorecard NOM-035 y la Calculadora de ROI capturan prospectos antes de que estén listos para una reunión. Baja fricción, alto valor. Promovidos mediante carruseles PDF en LinkedIn."
              delay={150}
            />
            <PillarCard
              number="03"
              icon={Target}
              title="Prospección con Sales Navigator"
              description="15–20 mensajes diarios altamente personalizados hacia Directores de RRHH en empresas de 50–500 empleados en CDMX, Monterrey y Guadalajara. La plantilla lidera con valor, no con un pitch."
              delay={300}
            />
          </div>

          {/* Outreach template */}
          <div className="mt-12 bg-white/5 border border-white/10 p-8 max-w-2xl">
            <div className="text-[#C4622D] text-xs font-semibold uppercase tracking-widest mb-4">Plantilla de Mensaje Outbound</div>
            <blockquote className="text-[#FAF6F0]/90 text-sm leading-relaxed italic border-l-2 border-[#C4622D] pl-4">
              Hola [Nombre],<br /><br />
              He estado siguiendo el crecimiento de [Empresa] y noté que están expandiendo su equipo. En Karan, recientemente analizamos cómo las empresas del sector [Industria] están ajustando sus paquetes de beneficios para combatir la rotación en 2026.<br /><br />
              Armamos un breve reporte sobre cómo estructurar un "salario emocional" sin inflar el presupuesto de nómina. ¿Te parece si te lo comparto por aquí?
            </blockquote>
            <p className="text-[#FAF6F0]/50 text-xs mt-4">
              No pide reunión. Pide permiso para enviar valor. Esto aumenta la tasa de respuesta en un 40%.
            </p>
          </div>
        </div>
      </section>

      {/* ── 30 DAYS ── */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#C4622D]" />
              <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">04 — Entregables</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-4" style={{ fontFamily: "'Fraunces', serif" }}>
              Los primeros 30 días, semana a semana
            </h2>
            <p className="text-[#4A5568] leading-relaxed">
              13 entregables concretos y medibles. Nada de estrategias vagas — solo trabajo real con fechas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-4">
            <WeekBlock
              week="Semana 1"
              label="Fundación y Activos"
              color="bg-[#0B1F3A]"
              delay={0}
              deliverables={[
                { num: 1, title: "Optimización de 3 perfiles personales", description: "Titulares, 'Acerca de', 'Destacado' y foto de portada de Marisol, Alma y Alfredo." },
                { num: 2, title: "Optimización de la página corporativa", description: "Descripción, tagline, foto de portada y especialidades de Karan en LinkedIn." },
                { num: 3, title: "Scorecard NOM-035 (Lead Magnet #1)", description: "PDF descargable de autoevaluación de cumplimiento (8–10 páginas, con branding de Karan)." },
                { num: 4, title: "Landing page del lead magnet", description: "Página de captura con formulario de nombre, correo y tamaño de empresa." },
              ]}
            />
            <WeekBlock
              week="Semana 2"
              label="Motor de Contenido"
              color="bg-[#C4622D]"
              delay={100}
              deliverables={[
                { num: 5, title: "Calendario de contenido (30 días)", description: "Temas, formatos, responsable y fecha de cada publicación." },
                { num: 6, title: "4 carruseles PDF listos para publicar", description: "NOM-035, rotación de personal, Beneficios 360 y señales de alerta de bienestar." },
                { num: 7, title: "4 posts de texto para los socios", description: "Publicaciones personales en formato de historia o insight, listas para publicar." },
              ]}
            />
            <WeekBlock
              week="Semana 3"
              label="Arranque Outbound"
              color="bg-[#0B1F3A]"
              delay={200}
              deliverables={[
                { num: 8, title: "Configuración de Sales Navigator", description: "3 listas de prospectos por industria (manufactura, finanzas, hospitalidad) con 50–100 contactos c/u." },
                { num: 9, title: "Secuencia de mensajes outbound", description: "3 mensajes (conexión + seguimiento 1 + seguimiento 2) por segmento de industria." },
                { num: 10, title: "Inicio de prospección", description: "15–20 solicitudes de conexión personalizadas por día hacia los prospectos identificados." },
              ]}
            />
            <WeekBlock
              week="Semana 4"
              label="Optimización y Reporte"
              color="bg-[#C4622D]"
              delay={300}
              deliverables={[
                { num: 11, title: "Calculadora de ROI (Lead Magnet #2)", description: "Plantilla Excel con branding de Karan para conversaciones con CFOs." },
                { num: 12, title: "Reporte de resultados del Mes 1", description: "Alcance, engagement, descargas, tasa de aceptación y leads capturados." },
                { num: 13, title: "Sesión de revisión estratégica", description: "60 minutos con el equipo de Karan para revisar resultados y definir el Mes 2." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── LEAD MAGNET SECTION + FORM ── */}
      <section id="lead-form" className="py-24 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: image + value prop */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-[#C4622D]" />
                <span className="text-[#C4622D] text-xs font-semibold uppercase tracking-[0.2em]">Recurso Gratuito</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Descarga el Scorecard NOM-035 gratis
              </h2>
              <p className="text-[#FAF6F0]/70 leading-relaxed mb-8">
                Evalúa en 10 minutos el nivel de cumplimiento de tu empresa con la NOM-035. Identifica las brechas antes de que lo haga una auditoría oficial.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Lista de verificación de los 7 dominios NOM-035",
                  "Escala de madurez por área (Bajo / Medio / Alto)",
                  "Plan de acción priorizado con responsables sugeridos",
                  "Estimación de riesgo legal por brecha identificada",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C4622D] flex-shrink-0 mt-0.5" />
                    <span className="text-[#FAF6F0]/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663533662350/RfQ4Ehd6ZycTp76NsJ6VbX/karan-lead-magnet-GCn2ruF6D3jjxcaoUJcbK5.webp"
                alt="NOM-035 Scorecard y Calculadora de ROI"
                className="w-full max-w-md rounded-sm shadow-2xl"
              />
            </div>

            {/* Right: form */}
            <div className="bg-[#FAF6F0] p-8 lg:p-10">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2" style={{ fontFamily: "'Fraunces', serif" }}>
                  Recibe tu Scorecard ahora
                </h3>
                <p className="text-[#4A5568] text-sm">
                  Completa el formulario y te enviamos el recurso de inmediato.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="py-16 bg-[#C4622D]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard value="113K" label="Asegurados activos" />
            <StatCard value="339K" label="Beneficiarios" />
            <StatCard value="380M" label="MDP reembolsados" />
            <StatCard value="30 días" label="Para ver resultados" />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0B1F3A] py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#C4622D] flex items-center justify-center">
              <Linkedin className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white/60 text-sm">Estrategia preparada por <strong className="text-white">Wasilda</strong> para Karan Consulting Group</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#C4622D]" />
            <span className="text-white/40 text-xs">Mayo 2026</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
