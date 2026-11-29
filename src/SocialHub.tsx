import { FormEvent, useState } from "react";
import BrandLogo from "./BrandLogo";
import { getWebsiteChatReply } from "./chatbot";
import {
  facebookPageEmbedUrl,
  facebookProfileUrl,
  instagramPostEmbedUrl,
  instagramPostUrl,
  instagramProfileUrl,
} from "./socialLinks";

type Channel = "instagram" | "facebook" | "whatsapp";
type IconName =
  | Channel
  | "arrow"
  | "send"
  | "bookmark"
  | "home"
  | "grid"
  | "more"
  | "check"
  | "bot"
  | "phone";

const photos = {
  bakery:
    "https://images.unsplash.com/photo-1644015272264-2d70518c2046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1400",
  dough:
    "https://images.unsplash.com/photo-1652283321082-72bb2b601abd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
};

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    facebook: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1Z" />,
    whatsapp: (
      <path d="M20 11.5a8 8 0 0 1-11.8 7L3 20l1.5-5A8 8 0 1 1 20 11.5Zm-10-3c.2 2 1.8 4 4 5l1.5-1 2 1.5c-.4 1.8-1.7 2.5-3.5 2-3.5-1-6.2-3.8-7-7-.4-1.8.4-3 2-3.5l1 3Z" />
    ),
    arrow: <path d="M19 12H5m6-6-6 6 6 6" />,
    send: <path d="m22 2-7 20-4-9-9-4 20-7Zm-11 11 5-5" />,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    home: <path d="m3 11 9-8 9 8v10h-6v-6H9v6H3V11Z" />,
    grid: <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z" />,
    more: <path d="M5 12h.01M12 12h.01M19 12h.01" />,
    check: <path d="m5 12 4 4L19 6" />,
    bot: <path d="M12 3v3m-7 5h14v9H5v-9Zm3 4h.01M16 15h.01M9 19h6M3 14H1m22 0h-2" />,
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2c-8.6-1-15.5-7.8-16.5-16.4A2 2 0 0 1 5.3 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9.2 11a16 16 0 0 0 3.8 3.8l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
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

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <BrandLogo
      className={`shrink-0 rounded-full object-contain ${small ? "h-9 w-9" : "h-12 w-12"}`}
    />
  );
}

function InstagramView() {
  return (
    <div className="mx-auto max-w-[760px] overflow-hidden border border-[#183025]/10 bg-white shadow-[0_30px_90px_rgba(24,48,37,.12)]">
      <div className="flex h-16 items-center justify-between border-b border-black/10 px-5">
        <span className="font-display text-2xl">Instagram</span>
        <div className="flex items-center gap-5">
          <Icon name="home" />
          <Icon name="send" />
          <Icon name="more" />
        </div>
      </div>
      <div className="p-5 sm:p-8">
        <div className="grid grid-cols-[92px_1fr] gap-6 sm:grid-cols-[140px_1fr] sm:gap-10">
          <div className="rounded-full bg-gradient-to-br from-[#b04473] via-[#e6973e] to-[#ead35a] p-1">
            <div className="rounded-full bg-white p-1">
              <BrandLogo className="aspect-square w-full rounded-full object-contain" />
            </div>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xl hover:underline"
              >
                @novabreadcompany
              </a>
              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#1d64b4] px-5 py-2 text-sm font-bold text-white"
              >
                Seguir
              </a>
              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#edf0f2] px-5 py-2 text-sm font-bold"
              >
                Mensaje
              </a>
            </div>
            <div className="mt-5 text-sm leading-5">
              <strong>Novabread</strong>
              <p className="mt-2">
                MÁS HIGIENE EN CADA HORNEADA,
                <br />
                MENOS RIESGOS EN TU PRODUCCIÓN.
                <br />
                MÁS TRANQUILIDAD PARA TU PANADERÍA Y PASTELERÍA
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-black/10 p-5 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#607168]">
            Publicación de Instagram
          </p>
          <iframe
            title="Publicación de Instagram: Socios Empresariales"
            src={instagramPostEmbedUrl}
            className="mx-auto mt-4 block h-[680px] w-full max-w-[540px] border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <a
            href={instagramPostUrl}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-3 block w-fit text-sm font-semibold text-[#1e5a3a] underline underline-offset-4"
          >
            ¿No carga la publicación? Ábrela en Instagram
          </a>
        </div>
      </div>
    </div>
  );
}

function FacebookView() {
  return (
    <div className="mx-auto max-w-[760px] overflow-hidden border border-[#183025]/10 bg-white shadow-[0_30px_90px_rgba(24,48,37,.12)]">
      <div className="flex flex-wrap items-center gap-4 p-5 sm:p-8">
        <BrandMark />
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold">Novabread</h2>
          <p className="mt-1 text-sm text-[#607168]">Producto/servicio · Facebook</p>
        </div>
        <a
          href={facebookProfileUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-[#1877f2] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1669d8]"
        >
          Ver perfil
        </a>
      </div>
      <div className="border-t border-[#183025]/10 p-4 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#607168]">
          Publicaciones de Facebook
        </p>
        <iframe
          title="Publicaciones de Novabread en Facebook"
          src={facebookPageEmbedUrl}
          className="mx-auto mt-4 block h-[760px] w-full max-w-[500px] border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <a
          href={facebookProfileUrl}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-3 block w-fit text-center text-sm font-semibold text-[#1d64b4] underline underline-offset-4"
        >
          ¿No cargan las publicaciones? Ábrelas en Facebook
        </a>
      </div>
    </div>
  );
}

type ChatMessage = { from: "bot" | "user"; text: string };

function WhatsAppView() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: "bot", text: "Hola, soy el asistente de Nova Bread. Estoy aquí para orientarte." },
    { from: "bot", text: "Cuéntame, ¿qué quieres mejorar en tu panadería?" },
  ]);
  const [message, setMessage] = useState("");

  const addUserMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((current) => [
      ...current,
      { from: "user", text },
      { from: "bot", text: getWebsiteChatReply(text) },
    ]);
    setMessage("");
  };

  const submitMessage = (event: FormEvent) => {
    event.preventDefault();
    addUserMessage(message);
  };

  return (
    <div className="mx-auto grid max-w-[1020px] gap-7 lg:grid-cols-[.68fr_1.32fr]">
      <div className="self-center">
        <p className="section-label text-[#178c55]">Asistente web</p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Un chat web que orienta y conecta.
        </h2>
        <p className="mt-5 leading-7 text-[#607168]">
          La conversación recoge la necesidad del panadero, ofrece respuestas iniciales y facilita
          el paso a una asesoría humana.
        </p>
        <div className="mt-8 space-y-4">
          {[
            "Disponible las 24 horas",
            "Respuestas sobre servicios y pagos",
            "Derivación a un asesor de Nova Bread",
          ].map((item) => (
            <p key={item} className="flex items-center gap-3 font-semibold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#dff2e7] text-[#178c55]">
                <Icon name="check" className="h-4 w-4" />
              </span>
              {item}
            </p>
          ))}
        </div>
      </div>
      <div className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[28px] border-[8px] border-[#183025] bg-[#efeae2] shadow-[0_30px_90px_rgba(24,48,37,.2)]">
        <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
          <BrandMark small />
          <div>
            <p className="font-bold">Nova Bread</p>
            <p className="text-xs text-white/70">Vista previa</p>
          </div>
          <Icon name="phone" className="ml-auto" />
          <Icon name="more" />
        </div>
        <div className="h-[470px] overflow-y-auto bg-[radial-gradient(#b9afa1_1px,transparent_1px)] bg-[size:18px_18px] p-4">
          <div className="mb-4 text-center">
            <span className="bg-[#fff3c4] px-3 py-1.5 text-[10px] text-black/55 shadow-sm">
              Tus mensajes están protegidos
            </span>
          </div>
          <div className="space-y-3">
            {messages.map((item, index) => (
              <div
                key={`${item.text}-${index}`}
                className={`flex ${item.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[84%] px-3 py-2 text-sm leading-5 shadow-sm ${item.from === "user" ? "rounded-l-lg rounded-br-lg bg-[#d9fdd3]" : "rounded-r-lg rounded-bl-lg bg-white"}`}
                >
                  {item.text}
                  <span className="ml-2 text-[9px] text-black/40">10:{12 + index}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "¿Qué incluye el diagnóstico?",
              "¿Qué manuales pueden elaborar?",
              "¿En qué consiste el acompañamiento?",
              "¿Qué medios de pago aceptan?",
            ].map((reply) => (
              <button
                key={reply}
                onClick={() => addUserMessage(reply)}
                className="rounded-full border border-[#178c55]/40 bg-white px-3 py-2 text-xs font-bold text-[#075e54] shadow-sm"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
        <form onSubmit={submitMessage} className="flex gap-2 bg-[#f0f2f5] p-3">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Escribe un mensaje"
            className="min-w-0 flex-1 rounded-full bg-white px-4 py-3 text-sm outline-none"
          />
          <button
            type="submit"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#00a884] text-white"
            aria-label="Enviar mensaje"
          >
            <Icon name="send" className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function SocialHub() {
  const [activeChannel, setActiveChannel] = useState<Channel>("instagram");

  return (
    <div className="min-h-screen bg-[#f5f1e9] text-[#183025]">
      <header className="border-b border-[#183025]/10 bg-[#fbf8f1]">
        <div className="mx-auto flex min-h-[78px] max-w-[1320px] items-center justify-between gap-5 px-5 py-3 sm:px-8">
          <a href="#/" className="flex items-center gap-3">
            <Icon name="arrow" />
            <BrandMark small />
            <span>
              <strong className="block font-display text-xl leading-none">Nova Bread</strong>
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-[#ad6b26]">
                Canales digitales
              </span>
            </span>
          </a>
          <span className="hidden text-sm text-[#607168] sm:block">
            Propuesta visual para redes y atención
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-[240px_1fr]">
        <aside className="border-b border-[#183025]/10 bg-[#fbf8f1] p-4 lg:min-h-[calc(100vh-78px)] lg:border-b-0 lg:border-r lg:p-6">
          <p className="hidden text-xs font-bold uppercase tracking-[.18em] text-[#607168] lg:block">
            Selecciona un canal
          </p>
          <nav className="flex gap-2 overflow-x-auto lg:mt-5 lg:flex-col">
            {[
              ["instagram", "Instagram", "Contenido y comunidad"],
              ["facebook", "Facebook", "Difusión y confianza"],
              ["whatsapp", "WhatsApp (vista previa)", "Continuación con una persona"],
            ].map(([id, label, description]) => (
              <button
                key={id}
                onClick={() => setActiveChannel(id as Channel)}
                className={`flex shrink-0 items-center gap-3 px-4 py-3 text-left transition-colors lg:w-full ${activeChannel === id ? "bg-[#183025] text-white" : "hover:bg-[#efe4cf]"}`}
              >
                <Icon name={id as Channel} />
                <span>
                  <strong className="block text-sm">{label}</strong>
                  <span
                    className={`hidden text-xs lg:block ${activeChannel === id ? "text-white/55" : "text-[#607168]"}`}
                  >
                    {description}
                  </span>
                </span>
              </button>
            ))}
          </nav>
          <div className="mt-8 hidden border-t border-[#183025]/10 pt-6 lg:block">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ad6b26]">Objetivo</p>
            <p className="mt-3 text-sm leading-6 text-[#607168]">
              Crear reconocimiento, orientar nuevos clientes y convertir conversaciones en
              asesorías.
            </p>
          </div>
        </aside>

        <main className="min-w-0 p-4 sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="section-label text-[#ad6b26]">Interfaz de canal</p>
              <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                {activeChannel === "instagram"
                  ? "Perfil de Instagram"
                  : activeChannel === "facebook"
                    ? "Página de Facebook"
                    : "Vista previa de WhatsApp"}
              </h1>
            </div>
            <span className="w-fit border border-[#183025]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#607168]">
              Vista interactiva
            </span>
          </div>
          {activeChannel === "instagram" && <InstagramView />}
          {activeChannel === "facebook" && <FacebookView />}
          {activeChannel === "whatsapp" && <WhatsAppView />}
        </main>
      </div>
    </div>
  );
}
