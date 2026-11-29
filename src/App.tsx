import { FormEvent, useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";
import { getWebsiteChatReply } from "./chatbot";
import { facebookProfileUrl, instagramProfileUrl } from "./socialLinks";

const heroImage =
  "https://images.unsplash.com/photo-1612884610549-ce221d92514a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhcnRpc2FuJTIwYmFrZXIlMjBzbWFsbCUyMGJha2VyeSUyMGJyZWFkJTIwd29ya3Nob3B8ZW58MXx8fHwxNzkzOTI4MzYwfDA&ixlib=rb-4.1.0&q=85&w=1400";

const breadImage =
  "https://images.unsplash.com/photo-1567395401530-d99add784641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxhcnRpc2FuJTIwYmFrZXIlMjBzbWFsbCUyMGJha2VyeSUyMGJyZWFkJTIwd29ya3Nob3B8ZW58MXx8fHwxNzkzOTI4MzYwfDA&ixlib=rb-4.1.0&q=85&w=1000";

type IconName =
  | "check"
  | "shield"
  | "book"
  | "spark"
  | "arrow"
  | "message"
  | "menu"
  | "close"
  | "megaphone"
  | "chart"
  | "card"
  | "transfer"
  | "cash"
  | "bot"
  | "send"
  | "facebook"
  | "instagram"
  | "whatsapp";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    check: <path d="m5 12 4 4L19 6" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-5" />,
    book: (
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Zm0 0A2.5 2.5 0 0 0 6.5 22H20v-5" />
    ),
    spark: (
      <path d="m12 3-1.6 4.4L6 9l4.4 1.6L12 15l1.6-4.4L18 9l-4.4-1.6L12 3ZM5 16l-.8 2.2L2 19l2.2.8L5 22l.8-2.2L8 19l-2.2-.8L5 16Z" />
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    megaphone: (
      <path d="m3 11 15-6v14L3 13v-2Zm0 0v2m4 2 1.5 5h3L10 16m8-8c2 1 3 2.2 3 4s-1 3-3 4" />
    ),
    chart: <path d="M4 20V10m6 10V4m6 16v-7m5 7H2" />,
    card: <path d="M3 6h18v12H3V6Zm0 4h18M7 15h3" />,
    transfer: <path d="M4 7h14m-4-4 4 4-4 4M20 17H6m4 4-4-4 4-4" />,
    cash: (
      <path d="M3 6h18v12H3V6Zm3 3a3 3 0 0 0 3-3m9 3a3 3 0 0 1-3-3M6 15a3 3 0 0 1 3 3m9-3a3 3 0 0 0-3 3m0-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    ),
    bot: <path d="M12 3v3m-7 5h14v9H5v-9Zm3 4h.01M16 15h.01M9 19h6M3 14H1m22 0h-2" />,
    send: <path d="m22 2-7 20-4-9-9-4 20-7Zm-11 11 5-5" />,
    facebook: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1Z" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    whatsapp: (
      <path d="M20 11.5a8 8 0 0 1-11.8 7L3 20l1.5-5A8 8 0 1 1 20 11.5Zm-10-3c.2 2 1.8 4 4 5l1.5-1 2 1.5c-.4 1.8-1.7 2.5-3.5 2-3.5-1-6.2-3.8-7-7-.4-1.8.4-3 2-3.5l1 3Z" />
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const services = [
  {
    icon: "shield" as const,
    number: "01",
    title: "Diagnóstico",
    description:
      "Revisamos contigo cómo funciona la panadería —sus procesos, prácticas y documentación disponible— para reconocer qué conviene fortalecer primero.",
    details: [
      "Conversación inicial sobre las metas y los retos de tu panadería.",
      "Revisión de las etapas de trabajo y las prácticas que aplica actualmente el equipo.",
      "Identificación de fortalezas, puntos por atender y oportunidades de mejora.",
      "Recomendaciones priorizadas y adaptadas a la operación del negocio.",
    ],
    process:
      "Partimos de la información que nos compartas y observamos los procesos actuales para entender el contexto antes de proponer cambios.",
    outcome:
      "Obtendrás una visión organizada de la situación y una ruta inicial para decidir qué acciones conviene abordar primero.",
  },
  {
    icon: "book" as const,
    number: "02",
    title: "Elaboración de manuales",
    description:
      "Creamos manuales y documentos claros, basados en cómo opera tu panadería y pensados para apoyar el trabajo cotidiano del equipo.",
    details: [
      "Recopilación y organización de la información de tus procesos.",
      "Estructuración de procedimientos, pasos de trabajo y responsabilidades.",
      "Redacción sencilla para que el equipo pueda consultar y entender cada documento.",
      "Revisión del contenido para ajustarlo a la forma de trabajo de tu panadería.",
    ],
    process:
      "Ordenamos la información existente, identificamos lo que hace falta documentar y preparamos el contenido para revisarlo contigo.",
    outcome:
      "Contarás con documentos prácticos y contextualizados que pueden servir como referencia para el equipo y facilitar la consistencia del trabajo.",
  },
  {
    icon: "message" as const,
    number: "03",
    title: "Acompañamiento",
    description:
      "Trabajamos contigo para llevar las recomendaciones a la práctica, resolver dudas y dar seguimiento a los cambios acordados.",
    details: [
      "Definición de objetivos y acciones prioritarias.",
      "Orientación durante la implementación de las mejoras acordadas.",
      "Revisión de avances, dudas y dificultades que surjan en el camino.",
      "Ajuste de los siguientes pasos según los resultados y necesidades del negocio.",
    ],
    process:
      "Acordamos en qué enfocarnos, revisamos cómo avanzan las acciones y conversamos sobre los ajustes que puedan ayudar a sostenerlas.",
    outcome:
      "Avanzarás con próximos pasos claros. El alcance y la frecuencia del acompañamiento se definen contigo según tus necesidades.",
  },
];

const questions = [
  {
    label: "Limpieza y desinfección",
    prompt: "¿Tienes documentados tus procesos de limpieza y desinfección?",
    strength: "Tienes documentados los procesos de limpieza y desinfección.",
    priority:
      "Documenta los pasos y acuerdos de limpieza y desinfección para que el equipo pueda consultarlos y aplicarlos.",
    service: "Elaboración de manuales",
  },
  {
    label: "Buenas Prácticas de Manufactura",
    prompt: "¿Tu equipo conoce y aplica las Buenas Prácticas de Manufactura?",
    strength: "Tu equipo conoce y aplica las Buenas Prácticas de Manufactura.",
    priority:
      "Refuerza con el equipo cómo aplicar las buenas prácticas en las tareas cotidianas y acuerden cómo darles seguimiento.",
    service: "Acompañamiento",
  },
  {
    label: "Recetas y tiempos",
    prompt: "¿Tus recetas y tiempos de producción están estandarizados?",
    strength: "Tienes recetas y tiempos de producción estandarizados.",
    priority:
      "Registra recetas, cantidades y tiempos clave para ayudar a repetir los resultados de producción.",
    service: "Elaboración de manuales",
  },
];

type DiagnosticResult = {
  summary: string;
  strengths: string[];
  priorities: { label: string; action: string }[];
  services: string[];
};

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "573238501656").replace(/\D/g, "");
const buildWhatsAppUrl = (message: string) =>
  whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : null;
const whatsappUrl = buildWhatsAppUrl("Hola Nova Bread, quiero orientación para mejorar mi panadería.");

const contactChannels = [
  {
    icon: "whatsapp" as const,
    name: "WhatsApp",
    detail: "Orientación directa",
    href: whatsappUrl,
    color: "bg-[#178c55]",
  },
  {
    icon: "facebook" as const,
    name: "Facebook",
    detail: "Comunidad y novedades",
    href: facebookProfileUrl,
    color: "bg-[#1d64b4]",
  },
  {
    icon: "instagram" as const,
    name: "Instagram",
    detail: "Consejos y contenido",
    href: instagramProfileUrl,
    color: "bg-[#b04473]",
  },
];

type WebsiteChatMessage = { from: "bot" | "user"; text: string };

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<(typeof services)[number] | null>(null);
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<WebsiteChatMessage[]>([
    {
      from: "bot",
      text: "¡Hola! Soy el asistente web de Nova Bread. Puedo orientarte sobre diagnóstico, elaboración de manuales, acompañamiento y medios de pago.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatResponding, setChatResponding] = useState(false);
  const [quickQuestionsVisible, setQuickQuestionsVisible] = useState(true);
  const [selectedService, setSelectedService] = useState("Diagnóstico");
  const [selectedPayment, setSelectedPayment] = useState("Transferencia bancaria");
  const [paymentReady, setPaymentReady] = useState(false);
  const serviceDialogRef = useRef<HTMLDialogElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatReplyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const dialog = serviceDialogRef.current;
    if (!dialog) return;

    if (activeService && !dialog.open) {
      dialog.showModal();
    } else if (!activeService && dialog.open) {
      dialog.close();
    }
  }, [activeService]);

  useEffect(() => {
    if (chatOpen) chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatOpen]);

  useEffect(
    () => () => {
      if (chatReplyTimerRef.current !== null) {
        window.clearTimeout(chatReplyTimerRef.current);
      }
    },
    [],
  );

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const sendChatMessage = (text: string) => {
    const message = text.trim();
    if (!message || chatResponding) return;

    setChatMessages((current) => [...current, { from: "user", text: message }]);
    setChatInput("");
    setQuickQuestionsVisible(false);
    setChatResponding(true);
    chatReplyTimerRef.current = window.setTimeout(() => {
      setChatMessages((current) => [
        ...current,
        { from: "bot", text: getWebsiteChatReply(message) },
      ]);
      setChatResponding(false);
      chatReplyTimerRef.current = null;
    }, 350);
  };

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendChatMessage(chatInput);
  };

  const lastUserMessage = [...chatMessages].reverse().find((message) => message.from === "user");
  const whatsappHandoffUrl = buildWhatsAppUrl(
    `Hola Nova Bread, vengo desde su página web y quiero continuar mi consulta con una persona.${lastUserMessage ? ` Mi consulta: ${lastUserMessage.text}` : ""}`,
  );

  const handleDiagnostic = (event: FormEvent) => {
    event.preventDefault();
    const yesCount = answers.filter((answer) => answer === "si").length;
    const strengths = questions
      .filter((_, index) => answers[index] === "si")
      .map((question) => question.strength);
    const priorities = questions.flatMap((question, index) =>
      answers[index] === "no"
        ? [{ label: question.label, action: question.priority }]
        : [],
    );
    const services =
      yesCount === 0
        ? ["Diagnóstico"]
        : yesCount === questions.length
          ? ["Acompañamiento"]
          : Array.from(
              new Set(
                questions
                  .filter((_, index) => answers[index] === "no")
                  .map((question) => question.service),
              ),
            );
    const summary =
      yesCount === questions.length
        ? "Las tres prácticas consultadas ya forman parte del trabajo de tu panadería. El siguiente paso puede ser mantenerlas y seguir identificando oportunidades de mejora."
        : yesCount === 0
          ? "Tus respuestas muestran varias prácticas por organizar. Un diagnóstico puede ayudarte a priorizar y definir por dónde empezar según tu operación."
          : `${yesCount} de ${questions.length} prácticas consultadas ya están en marcha. Reforzar los puntos pendientes puede ayudar a construir procesos más claros y consistentes.`;

    setResult({ summary, strengths, priorities, services });
  };

  const preparePayment = (event: FormEvent) => {
    event.preventDefault();
    setPaymentReady(true);
  };

  const paymentWhatsAppUrl = buildWhatsAppUrl(
    `Hola Nova Bread, me interesa: ${selectedService}. Prefiero pagar por ${selectedPayment}.`,
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbf8f1] text-[#183025]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#183025]/10 bg-[#fbf8f1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => navigateTo("inicio")}
            className="group flex items-center gap-3 text-left"
            aria-label="Ir al inicio"
          >
            <BrandLogo className="h-10 w-10 rounded-full object-contain transition-transform group-hover:rotate-6" />
            <span>
              <strong className="block font-display text-xl leading-none tracking-tight">
                Nova Bread
              </strong>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ad6b26]">
                Crece con confianza
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
            {[
              ["Servicios", "servicios"],
              ["Sistema Nova Bread", "sistema"],
              ["Diagnóstico", "diagnostico"],
              ["Pagos", "pagos"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => navigateTo(id)}
                className="text-sm font-semibold transition-colors hover:text-[#ad6b26]"
              >
                {label}
              </button>
            ))}
            <a
              href="#/canales"
              className="text-sm font-semibold transition-colors hover:text-[#ad6b26]"
            >
              Redes
            </a>
            <button
              onClick={() => navigateTo("contacto")}
              className="bg-[#1e5a3a] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_0_#143d28] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
            >
              Hablemos
            </button>
          </nav>

          <button
            className="grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#183025]/10 bg-[#fbf8f1] px-5 py-5 md:hidden">
            {[
              ["Servicios", "servicios"],
              ["Sistema Nova Bread", "sistema"],
              ["Cómo funciona", "metodo"],
              ["Diagnóstico", "diagnostico"],
              ["Pagos", "pagos"],
              ["Hablemos", "contacto"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => navigateTo(id)}
                className="block w-full border-b border-[#183025]/10 py-3 text-left font-semibold"
              >
                {label}
              </button>
            ))}
            <a
              href="#/canales"
              className="block w-full border-b border-[#183025]/10 py-3 text-left font-semibold"
            >
              Ver interfaces de redes
            </a>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="relative pt-[76px]">
          <div className="absolute inset-0 top-[76px] bg-[linear-gradient(115deg,#f4ead4_0%,#fbf8f1_58%)]" />
          <div className="relative mx-auto grid min-h-[750px] max-w-[1240px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.04fr_.96fr] lg:py-20">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 border border-[#ad6b26]/30 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8b541f]">
                <span className="h-2 w-2 rounded-full bg-[#d99b45]" />
                Para panaderos que quieren avanzar
              </div>
              <h1 className="font-display text-[clamp(3.5rem,7vw,6.7rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
                Tu pasión
                <span className="mt-2 block text-[#1e5a3a]">merece crecer.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#4f6359]">
                Asesoramos, capacitamos y acompañamos a pequeños panaderos para que produzcan con
                mayor calidad, seguridad y confianza.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => navigateTo("diagnostico")}
                  className="group inline-flex items-center justify-center gap-3 bg-[#1e5a3a] px-7 py-4 font-bold text-white shadow-[0_7px_0_#143d28] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
                >
                  Haz tu diagnóstico gratuito
                  <Icon
                    name="arrow"
                    className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  />
                </button>
                <button
                  onClick={() => navigateTo("servicios")}
                  className="inline-flex items-center justify-center border border-[#183025]/20 px-7 py-4 font-bold transition-colors hover:bg-white"
                >
                  Conoce nuestros servicios
                </button>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#4f6359]">
                {["Enfoque práctico", "Atención personalizada", "Resultados aplicables"].map(
                  (item) => (
                    <span key={item} className="flex items-center gap-2">
                      <Icon name="check" className="h-4 w-4 text-[#1e5a3a]" />
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[550px] lg:ml-auto">
              <div className="absolute -left-7 -top-7 h-28 w-28 border-l-2 border-t-2 border-[#d99b45] sm:-left-10 sm:-top-10" />
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9deca]">
                <img
                  className="h-full w-full object-cover"
                  src={heroImage}
                  alt="Panadero trabajando una masa artesanal sobre una mesa"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13251c]/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-7 -left-3 max-w-[260px] bg-white p-5 shadow-[0_20px_60px_rgba(39,54,44,.18)] sm:-left-14">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e8f1eb] text-[#1e5a3a]">
                    <Icon name="shield" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold">Más seguridad</p>
                    <p className="mt-1 text-sm leading-5 text-[#607168]">
                      Procesos claros para un producto confiable.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-3 top-8 bg-[#d99b45] px-5 py-4 text-[#2f2418] shadow-lg sm:-right-8">
                <p className="text-xs font-bold uppercase tracking-widest">BPM + INVIMA</p>
                <p className="font-display text-lg font-semibold">Sin enredos</p>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="bg-[#183025] py-24 text-white">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="section-label text-[#e5b76e]">Lo que hacemos</p>
                <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                  Conocimiento que transforma tu panadería.
                </h2>
              </div>
              <p className="max-w-lg text-lg leading-8 text-white/65 lg:justify-self-end">
                No entregamos fórmulas genéricas. Entendemos tu realidad y construimos contigo
                soluciones que puedas aplicar desde el primer día.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`group relative py-10 sm:px-7 sm:py-14 ${index === 1 ? "border-t border-white/15 sm:border-t-0 sm:border-l" : ""} ${index === 2 ? "border-t border-white/15 sm:border-l-0 lg:border-t-0 lg:border-l" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    aria-haspopup="dialog"
                    className="relative block w-full cursor-pointer text-left outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e5b76e]"
                  >
                    <span className="absolute right-6 top-0 font-display text-6xl font-semibold text-white/[.06]">
                      {service.number}
                    </span>
                    <span className="grid h-12 w-12 place-items-center border border-[#e5b76e]/50 text-[#e5b76e] transition-colors group-hover:bg-[#e5b76e] group-hover:text-[#183025]">
                      <Icon name={service.icon} />
                    </span>
                    <h3 className="mt-8 font-display text-2xl font-semibold">{service.title}</h3>
                    <p className="mt-4 leading-7 text-white/60">{service.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#e5b76e]">
                      Ver detalles <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sistema" className="relative overflow-hidden bg-[#f7f1e5] py-24 sm:py-28">
          <div className="absolute left-0 top-0 h-full w-[36%] bg-[#efe4cf]/55" />
          <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
              <div>
                <p className="section-label text-[#ad6b26]">Inspirado en tu prototipo</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                  Un sistema para crecer, no solo una asesoría.
                </h2>
              </div>
              <p className="max-w-xl text-lg leading-8 text-[#607168] lg:justify-self-end">
                Nova Bread conecta conocimiento, comunicación y seguimiento para convertir mejoras
                técnicas en reconocimiento, ventas y mayor rentabilidad.
              </p>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden border border-[#183025]/10 bg-[#183025]/10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: "megaphone" as const,
                  title: "Difusión y comunicación",
                  text: "Contenido útil y presencia digital para fortalecer el reconocimiento de tu panadería.",
                },
                {
                  icon: "message" as const,
                  title: "Atención profesional",
                  text: "Orientación cercana por el canal que te resulte más fácil, sin lenguaje complicado.",
                },
                {
                  icon: "shield" as const,
                  title: "Calidad y seguridad",
                  text: "BPM, requisitos INVIMA y mejores procesos para producir con confianza.",
                },
                {
                  icon: "chart" as const,
                  title: "Métricas de avance",
                  text: "Indicadores simples para saber qué mejoró y dónde debes seguir trabajando.",
                },
                {
                  icon: "spark" as const,
                  title: "Crecimiento en ventas",
                  text: "Un producto más consistente genera confianza, recomendación y nuevas oportunidades.",
                },
                {
                  icon: "transfer" as const,
                  title: "Inversión rentable",
                  text: "Priorizamos acciones realistas que protejan tu inversión y mejoren la rentabilidad.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="group bg-[#fbf8f1] p-7 transition-colors hover:bg-white sm:p-9"
                >
                  <span className="grid h-12 w-12 place-items-center bg-[#e8f1eb] text-[#1e5a3a] transition-colors group-hover:bg-[#1e5a3a] group-hover:text-white">
                    <Icon name={item.icon} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#607168]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo" className="py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div className="relative">
              <img
                className="aspect-[4/5] w-full object-cover"
                src={breadImage}
                alt="Canasta con panes artesanales frescos"
              />
              <div className="absolute -bottom-7 -right-3 bg-[#1e5a3a] p-6 text-white sm:-right-7">
                <p className="font-display text-4xl font-semibold">3 pasos</p>
                <p className="mt-1 text-sm text-white/75">para mejorar con claridad</p>
              </div>
            </div>
            <div className="lg:pl-12">
              <p className="section-label text-[#ad6b26]">Nuestro método</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                De la duda a un plan de acción.
              </h2>
              <div className="mt-10">
                {[
                  [
                    "Escuchamos",
                    "Conocemos tu historia, tus productos y los retos reales de tu negocio.",
                  ],
                  [
                    "Diagnosticamos",
                    "Revisamos tus procesos y encontramos las mejoras de mayor impacto.",
                  ],
                  [
                    "Te acompañamos",
                    "Creamos un plan práctico y avanzamos contigo hasta ver resultados.",
                  ],
                ].map(([title, description], index) => (
                  <div
                    key={title}
                    className="grid grid-cols-[52px_1fr] gap-5 border-t border-[#183025]/15 py-7"
                  >
                    <span className="font-display text-xl font-semibold text-[#ad6b26]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{title}</h3>
                      <p className="mt-2 leading-7 text-[#607168]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="diagnostico" className="bg-[#efe4cf] py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="section-label text-[#ad6b26]">Diagnóstico express</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                ¿Qué tan preparada está tu panadería?
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#607168]">
                Responde estas tres preguntas y descubre cuál puede ser tu siguiente paso.
              </p>
              <div className="mt-9 hidden h-px w-24 bg-[#ad6b26] lg:block" />
            </div>

            <form
              onSubmit={handleDiagnostic}
              className="bg-white p-6 shadow-[0_20px_70px_rgba(62,49,29,.1)] sm:p-10"
            >
              <div className="space-y-7">
                {questions.map((question, index) => (
                  <fieldset key={question.prompt}>
                    <legend className="mb-3 font-semibold leading-6">
                      {index + 1}. {question.prompt}
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        ["si", "Sí"],
                        ["no", "Todavía no"],
                      ].map(([value, label]) => (
                        <label
                          key={value}
                          className={`cursor-pointer border px-4 py-3 text-center text-sm font-bold transition-colors ${answers[index] === value ? "border-[#1e5a3a] bg-[#e8f1eb] text-[#1e5a3a]" : "border-[#183025]/15 hover:border-[#1e5a3a]/50"}`}
                        >
                          <input
                            className="sr-only"
                            type="radio"
                            name={`question-${index}`}
                            value={value}
                            required
                            checked={answers[index] === value}
                            onChange={() => {
                              const next = [...answers];
                              next[index] = value;
                              setAnswers(next);
                              setResult(null);
                            }}
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-3 bg-[#1e5a3a] px-6 py-4 font-bold text-white transition-colors hover:bg-[#17482e]"
              >
                Ver mi recomendación <Icon name="arrow" />
              </button>
              {result && (
                <div className="mt-6 border-l-4 border-[#d99b45] bg-[#fbf8f1] p-5" role="status">
                  <p className="font-display text-xl font-semibold">
                    Tu recomendación personalizada
                  </p>
                  <p className="mt-2 leading-6 text-[#52655b]">{result.summary}</p>
                  {result.strengths.length > 0 && (
                    <div className="mt-5">
                      <p className="text-sm font-bold text-[#1e5a3a]">Fortalezas identificadas</p>
                      <ul className="mt-2 space-y-2">
                        {result.strengths.map((strength) => (
                          <li key={strength} className="flex items-start gap-2 text-sm leading-6">
                            <Icon
                              name="check"
                              className="mt-1 h-4 w-4 shrink-0 text-[#1e5a3a]"
                            />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {result.priorities.length > 0 && (
                    <div className="mt-5">
                      <p className="text-sm font-bold">Puntos para fortalecer</p>
                      <ul className="mt-2 space-y-3">
                        {result.priorities.map((priority) => (
                          <li key={priority.label} className="text-sm leading-6">
                            <strong>{priority.label}:</strong> {priority.action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-5 border-t border-[#183025]/10 pt-4">
                    <p className="text-sm font-bold">Servicio recomendado</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {result.services.map((service) => (
                        <li
                          key={service}
                          className="bg-[#e8f1eb] px-3 py-1.5 text-sm font-bold text-[#1e5a3a]"
                        >
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo("contacto")}
                    className="mt-4 text-sm font-bold text-[#1d64b4] underline decoration-2 underline-offset-4"
                  >
                    Quiero recibir orientación
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>

        <section id="pagos" className="bg-[#fbf8f1] py-24 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-label text-[#ad6b26]">Formas de pago</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Invierte en tu negocio con facilidad.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#607168]">
                Elige el servicio que necesitas y coordina la alternativa de pago más cómoda para
                ti. Siempre confirmamos el alcance antes de cualquier pago.
              </p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
              <div className="border border-[#183025]/12 bg-white p-6 sm:p-9">
                <p className="text-sm font-bold uppercase tracking-[.14em] text-[#607168]">
                  Medios disponibles
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      icon: "transfer" as const,
                      title: "Transferencia",
                      text: "Bancolombia y otros bancos",
                    },
                    {
                      icon: "card" as const,
                      title: "Billeteras",
                      text: "Nequi y Daviplata",
                    },
                    {
                      icon: "cash" as const,
                      title: "Efectivo",
                      text: "Para atención presencial",
                    },
                  ].map((method) => (
                    <div key={method.title} className="border border-[#183025]/10 p-5">
                      <Icon name={method.icon} className="h-7 w-7 text-[#1d64b4]" />
                      <p className="mt-5 font-bold">{method.title}</p>
                      <p className="mt-1 text-sm leading-5 text-[#607168]">{method.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-start gap-3 bg-[#f4ead8] p-4 text-sm leading-6 text-[#52655b]">
                  <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#1e5a3a]" />
                  <p>
                    Pago seguro y acordado directamente. No solicitamos claves, códigos ni datos
                    bancarios confidenciales.
                  </p>
                </div>
              </div>

              <form onSubmit={preparePayment} className="bg-[#183025] p-6 text-white sm:p-9">
                <p className="section-label text-[#e5b76e]">Coordina tu servicio</p>
                <label className="mt-7 block text-sm font-bold" htmlFor="service">
                  ¿Qué necesitas?
                </label>
                <select
                  id="service"
                  value={selectedService}
                  onChange={(event) => {
                    setSelectedService(event.target.value);
                    setPaymentReady(false);
                  }}
                  className="mt-2 w-full border border-white/20 bg-white/10 px-4 py-3 text-white"
                >
                  <option className="text-[#183025]">Diagnóstico</option>
                  <option className="text-[#183025]">Elaboración de manuales</option>
                  <option className="text-[#183025]">Acompañamiento</option>
                </select>
                <label className="mt-6 block text-sm font-bold" htmlFor="payment">
                  Medio de pago preferido
                </label>
                <select
                  id="payment"
                  value={selectedPayment}
                  onChange={(event) => {
                    setSelectedPayment(event.target.value);
                    setPaymentReady(false);
                  }}
                  className="mt-2 w-full border border-white/20 bg-white/10 px-4 py-3 text-white"
                >
                  <option className="text-[#183025]">Transferencia bancaria</option>
                  <option className="text-[#183025]">Nequi</option>
                  <option className="text-[#183025]">Daviplata</option>
                  <option className="text-[#183025]">Efectivo</option>
                </select>
                <button
                  type="submit"
                  className="mt-7 flex w-full items-center justify-center gap-3 bg-[#e5b76e] px-6 py-4 font-bold text-[#183025] transition-colors hover:bg-[#f1c376]"
                >
                  Preparar solicitud <Icon name="arrow" />
                </button>
                {paymentReady && (
                  <div className="mt-5 border border-[#e5b76e]/40 bg-white/10 p-5" role="status">
                    <p className="font-bold text-[#f1c376]">Solicitud preparada</p>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {selectedService} · {selectedPayment}
                    </p>
                    {paymentWhatsAppUrl ? (
                      <a
                        href={paymentWhatsAppUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 font-bold text-white underline decoration-[#e5b76e] decoration-2 underline-offset-4"
                      >
                        Confirmar por WhatsApp <Icon name="whatsapp" />
                      </a>
                    ) : (
                      <p className="mt-4 text-sm text-white/70">
                        Configura el número de WhatsApp del negocio para enviar esta solicitud.
                      </p>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        <section id="contacto" className="relative overflow-hidden bg-[#1d64b4] py-24 text-white">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[80px] border-white/[.05]" />
          <div className="relative mx-auto max-w-[1100px] px-5 text-center sm:px-8">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/10">
              <Icon name="message" className="h-7 w-7" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[.2em] text-white/70">
              Hablemos de tu panadería
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              No tienes que resolverlo todo solo.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Cuéntanos en qué punto estás. Tendremos una primera conversación para entender tus
              necesidades y orientarte sin compromiso.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {contactChannels.map((channel) => {
                const content = (
                  <>
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-white ${channel.color}`}
                    >
                      <Icon name={channel.icon} />
                    </span>
                    <span>
                      <strong className="block">{channel.name}</strong>
                      <span className="text-sm text-white/65 group-hover:text-[#607168]">
                        {channel.detail}
                      </span>
                    </span>
                  </>
                );
                const className =
                  "group flex items-center gap-4 border border-white/20 bg-white/10 p-5 text-left transition-colors hover:bg-white hover:text-[#183025]";

                return channel.href ? (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={channel.name}
                    aria-disabled="true"
                    title="Configura el número de WhatsApp del negocio para habilitar este enlace."
                    className={`${className} cursor-not-allowed opacity-70`}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setChatOpen(true)}
              className="mt-7 inline-flex items-center gap-3 bg-[#f1c376] px-8 py-4 font-bold text-[#183025] shadow-[0_7px_0_#b17a2e] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
            >
              Hablar con el asistente <Icon name="bot" />
            </button>
          </div>
        </section>
      </main>

      <dialog
        ref={serviceDialogRef}
        aria-labelledby="service-dialog-title"
        onClose={() => setActiveService(null)}
        className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto border-0 bg-transparent p-0 text-[#183025] backdrop:bg-[#12251c]/70"
      >
        {activeService && (
          <div className="bg-[#fbf8f1] p-7 shadow-2xl sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <p className="section-label text-[#ad6b26]">Línea de atención</p>
              <button
                type="button"
                onClick={() => serviceDialogRef.current?.close()}
                aria-label="Cerrar detalles del servicio"
                className="grid h-10 w-10 shrink-0 place-items-center border border-[#183025]/15 transition-colors hover:bg-[#e8f1eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e5a3a]"
              >
                <Icon name="close" />
              </button>
            </div>
            <h2
              id="service-dialog-title"
              className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {activeService.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#52655b]">{activeService.description}</p>
            <h3 className="mt-8 text-sm font-bold uppercase tracking-[.14em] text-[#ad6b26]">
              Qué incluye
            </h3>
            <ul className="mt-4 space-y-3">
              {activeService.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 leading-6">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-[#1e5a3a]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-5 border-t border-[#183025]/10 pt-7 sm:grid-cols-2">
              <section>
                <h3 className="text-sm font-bold uppercase tracking-[.14em] text-[#ad6b26]">
                  Cómo trabajamos
                </h3>
                <p className="mt-3 leading-7 text-[#52655b]">{activeService.process}</p>
              </section>
              <section className="bg-[#e8f1eb] p-5">
                <h3 className="text-sm font-bold uppercase tracking-[.14em] text-[#1e5a3a]">
                  Qué puedes esperar
                </h3>
                <p className="mt-3 leading-7 text-[#52655b]">{activeService.outcome}</p>
              </section>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedService(activeService.title);
                serviceDialogRef.current?.close();
                navigateTo("pagos");
              }}
              className="mt-9 inline-flex items-center gap-2 bg-[#1e5a3a] px-6 py-3 font-bold text-white transition-colors hover:bg-[#17482e]"
            >
              Coordinar este servicio <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        )}
      </dialog>

      <footer className="bg-[#12251c] py-9 text-white/60">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-5 px-5 text-sm sm:px-8 md:flex-row">
          <div className="flex items-center gap-3 text-white">
            <BrandLogo className="h-9 w-9 rounded-full object-contain" />
            <span className="font-display text-lg font-semibold">Nova Bread</span>
          </div>
          <p>Asesoría y formación para pequeños panaderos.</p>
          <p>© {new Date().getFullYear()} Nova Bread</p>
        </div>
      </footer>

      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#1e5a3a] text-white shadow-[0_14px_40px_rgba(18,37,28,.35)] transition-transform hover:scale-105"
        aria-label={chatOpen ? "Cerrar asistente" : "Abrir asistente de Nova Bread"}
      >
        <Icon name={chatOpen ? "close" : "bot"} className="h-7 w-7" />
      </button>

      {chatOpen && (
        <aside
          className="fixed bottom-24 right-4 z-50 w-[calc(100%-2rem)] max-w-[380px] overflow-hidden border border-[#183025]/10 bg-white shadow-[0_24px_80px_rgba(18,37,28,.28)]"
          aria-label="Asistente virtual Nova Bread"
        >
          <div className="flex items-center justify-between bg-[#183025] p-5 text-white">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e5b76e] text-[#183025]">
                <Icon name="bot" />
              </span>
              <div>
                <p className="font-bold">Asistente web Nova Bread</p>
                <p className="text-xs text-white/60">Respuestas automáticas</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar chat"
              className="grid h-9 w-9 place-items-center text-white/70 transition-colors hover:text-white"
            >
              <Icon name="close" />
            </button>
          </div>
          <div
            className="max-h-72 min-h-[170px] space-y-3 overflow-y-auto bg-[#f7f1e5] p-4"
            role="log"
            aria-live="polite"
            aria-label="Conversación con el asistente"
          >
            {chatMessages.map((message, index) => (
              <div
                key={`${message.from}-${index}`}
                className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-line px-4 py-3 text-sm leading-6 shadow-sm ${
                    message.from === "user"
                      ? "bg-[#dff2e7] text-[#183025]"
                      : "bg-white text-[#52655b]"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="border-t border-[#183025]/10 p-4">
            {chatResponding ? (
              <p className="text-sm text-[#607168]" role="status">
                El asistente está preparando una respuesta...
              </p>
            ) : quickQuestionsVisible ? (
              <>
                <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#607168]">
                  Preguntas rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "¿Qué incluye el diagnóstico?",
                    "¿Qué manuales pueden elaborar?",
                    "¿En qué consiste el acompañamiento?",
                    "¿Qué medios de pago aceptan?",
                  ].map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => sendChatMessage(label)}
                      className="border border-[#183025]/15 px-3 py-2 text-left text-xs font-semibold transition-colors hover:border-[#1e5a3a] hover:bg-[#e8f1eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e5a3a]"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setQuickQuestionsVisible(true)}
                className="border border-[#183025]/15 px-3 py-2 text-sm font-semibold text-[#183025] transition-colors hover:border-[#1e5a3a] hover:bg-[#e8f1eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e5a3a]"
              >
                Volver a ver preguntas rápidas
              </button>
            )}
            <form onSubmit={handleChatSubmit} className="mt-4 flex gap-2">
              <input
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                maxLength={500}
                disabled={chatResponding}
                aria-label="Escribe tu pregunta"
                placeholder="Escribe tu pregunta"
                className="min-w-0 flex-1 border border-[#183025]/15 bg-white px-3 py-3 text-sm outline-none focus:border-[#1e5a3a]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || chatResponding}
                aria-label="Enviar mensaje"
                className="grid h-11 w-11 shrink-0 place-items-center bg-[#1e5a3a] text-white transition-colors hover:bg-[#17482e] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon name="send" className="h-5 w-5" />
              </button>
            </form>
            {whatsappHandoffUrl ? (
              <a
                href={whatsappHandoffUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 bg-[#178c55] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#106c40]"
              >
                Hablar con una persona por WhatsApp <Icon name="whatsapp" className="h-4 w-4" />
              </a>
            ) : (
              <p className="mt-3 text-center text-xs leading-5 text-[#607168]">
                Configura el número del negocio para habilitar el contacto por WhatsApp.
              </p>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
