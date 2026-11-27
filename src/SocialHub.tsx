import { FormEvent, useState } from "react";

type Channel = "instagram" | "facebook" | "whatsapp";
type IconName =
  | Channel
  | "arrow"
  | "heart"
  | "comment"
  | "send"
  | "bookmark"
  | "home"
  | "grid"
  | "more"
  | "check"
  | "bot"
  | "phone"
  | "search";

const photos = {
  bakery:
    "https://images.unsplash.com/photo-1644015272264-2d70518c2046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1400",
  loaves:
    "https://images.unsplash.com/photo-1746632331935-d912a7f6a11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
  baker:
    "https://images.unsplash.com/photo-1560427183-4efd29c38997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
  basket:
    "https://images.unsplash.com/photo-1567395401530-d99add784641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
  dough:
    "https://images.unsplash.com/photo-1652283321082-72bb2b601abd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
  breadBag:
    "https://images.unsplash.com/photo-1605002619349-82dce91bcee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxhcnRpc2FuJTIwYmFrZXJ5JTIwYnJlYWQlMjBtYWtpbmclMjB3b3Jrc2hvcCUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzkzOTI4ODA3fDA&ixlib=rb-4.1.0&q=85&w=1000",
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
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    comment: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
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
    search: <path d="m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />,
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
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-[#1e5a3a] font-bold text-white ${small ? "h-9 w-9 text-xs" : "h-12 w-12 text-sm"}`}
    >
      PS
    </span>
  );
}

function InstagramView() {
  const posts = [
    photos.loaves,
    photos.dough,
    photos.basket,
    photos.baker,
    photos.breadBag,
    photos.bakery,
  ];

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
              <div className="grid aspect-square place-items-center rounded-full bg-[#1e5a3a] font-display text-2xl text-white sm:text-4xl">
                PS
              </div>
            </div>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl">pansegura.co</h2>
              <button className="bg-[#1d64b4] px-5 py-2 text-sm font-bold text-white">
                Seguir
              </button>
              <button className="bg-[#edf0f2] px-5 py-2 text-sm font-bold">Mensaje</button>
            </div>
            <div className="mt-5 hidden gap-7 text-sm sm:flex">
              <span>
                <strong>48</strong> publicaciones
              </span>
              <span>
                <strong>1.284</strong> seguidores
              </span>
              <span>
                <strong>326</strong> seguidos
              </span>
            </div>
            <div className="mt-5 text-sm leading-5">
              <strong>Nova Bread | Asesoría para panaderos</strong>
              <p>Te ayudamos a producir con calidad, seguridad y confianza.</p>
              <p>Diagnóstico · Manuales · Acompañamiento</p>
              <button className="font-bold text-[#1d64b4]">pansegura.co/diagnostico</button>
            </div>
          </div>
        </div>
        <div className="mt-7 flex gap-5 overflow-x-auto border-b border-black/10 pb-7">
          {["Empieza aquí", "Diagnóstico", "Manuales", "Acompañamiento", "Pagos"].map((item, index) => (
            <div key={item} className="w-[72px] shrink-0 text-center">
              <div
                className={`mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-white ring-1 ring-black/15 ${index === 0 ? "bg-[#e5b76e]" : "bg-[#e8f1eb]"} text-[#183025]`}
              >
                <Icon name={index === 0 ? "check" : index === 3 ? "heart" : "bookmark"} />
              </div>
              <p className="mt-2 text-[11px] font-bold">{item}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-20 py-3 text-xs font-bold uppercase tracking-wider">
          <span className="flex items-center gap-2 border-b-2 border-[#183025] py-2">
            <Icon name="grid" className="h-4 w-4" />
            Publicaciones
          </span>
          <span className="hidden items-center gap-2 py-2 text-black/45 sm:flex">
            <Icon name="bookmark" className="h-4 w-4" />
            Guardado
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {posts.map((post, index) => (
            <div key={post} className="group relative aspect-square overflow-hidden bg-[#eee]">
              <img
                src={post}
                alt={`Publicación de Nova Bread ${index + 1}`}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
              {(index === 1 || index === 4) && (
                <div className="absolute inset-0 grid place-items-center bg-[#183025]/72 p-3 text-center font-display text-sm text-white sm:text-2xl">
                  {index === 1 ? "5 claves para una masa consistente" : "Diagnóstico gratuito"}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FacebookView() {
  return (
    <div className="mx-auto max-w-[980px] overflow-hidden border border-[#183025]/10 bg-[#f0f2f5] shadow-[0_30px_90px_rgba(24,48,37,.12)]">
      <div className="flex h-16 items-center gap-4 bg-white px-5 shadow-sm">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1877f2] font-bold text-white">
          f
        </span>
        <div className="flex max-w-[280px] flex-1 items-center gap-2 rounded-full bg-[#f0f2f5] px-4 py-2 text-sm text-black/55">
          <Icon name="search" className="h-4 w-4" />
          Buscar en Facebook
        </div>
        <span className="ml-auto text-sm font-bold text-[#1d64b4]">Página empresarial</span>
      </div>
      <div className="mx-auto max-w-[900px] bg-white">
        <div className="relative h-[260px] overflow-hidden sm:h-[350px]">
          <img
            src={photos.bakery}
            alt="Portada de la página Nova Bread"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-7 left-7 max-w-lg text-white">
            <p className="section-label text-[#f1c376]">Crece con confianza</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">Tu pasión merece crecer.</h2>
          </div>
        </div>
        <div className="relative px-5 pb-5 sm:px-8">
          <div className="-mt-10 flex flex-col gap-5 sm:flex-row sm:items-end">
            <BrandMark />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-3xl font-bold">Nova Bread</h2>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1877f2] text-white">
                  <Icon name="check" className="h-3 w-3" />
                </span>
              </div>
              <p className="mt-1 text-sm text-black/55">
                Asesoría profesional · Educación · 1,2 mil seguidores
              </p>
            </div>
            <div className="flex gap-2 sm:ml-auto">
              <button className="bg-[#1877f2] px-5 py-2.5 text-sm font-bold text-white">
                Enviar WhatsApp
              </button>
              <button className="bg-[#e4e6eb] px-4 py-2.5">
                <Icon name="more" />
              </button>
            </div>
          </div>
          <div className="mt-6 flex gap-7 overflow-x-auto border-t border-black/10 pt-4 text-sm font-bold">
            {["Publicaciones", "Información", "Servicios", "Fotos", "Opiniones"].map(
              (item, index) => (
                <span
                  key={item}
                  className={`shrink-0 py-2 ${index === 0 ? "border-b-2 border-[#1877f2] text-[#1877f2]" : "text-black/55"}`}
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-[900px] gap-4 p-4 md:grid-cols-[.75fr_1.25fr]">
        <aside className="h-fit bg-white p-5 shadow-sm">
          <h3 className="text-xl font-bold">Detalles</h3>
          <p className="mt-3 text-sm leading-6 text-black/65">
            Acompañamos a pequeños panaderos a mejorar sus procesos, cumplir buenas prácticas y
            crear productos más consistentes.
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <Icon name="phone" className="text-[#1877f2]" />
              Atención por WhatsApp
            </p>
            <p className="flex items-center gap-3">
              <Icon name="check" className="text-[#1877f2]" />
              Servicios en Colombia
            </p>
            <p className="flex items-center gap-3">
              <Icon name="heart" className="text-[#1877f2]" />
              100% recomendado
            </p>
          </div>
        </aside>
        <article className="bg-white shadow-sm">
          <div className="flex items-center gap-3 p-5">
            <BrandMark small />
            <div>
              <strong>Nova Bread</strong>
              <p className="text-xs text-black/45">Hace 2 h · Público</p>
            </div>
            <Icon name="more" className="ml-auto" />
          </div>
          <p className="px-5 pb-4 text-sm leading-6">
            ¿Tu pan sale diferente cada día? La estandarización de recetas y procesos puede ayudarte
            a mejorar la calidad, controlar costos y ganar la confianza de tus clientes.
          </p>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={photos.dough}
              alt="Proceso de amasado artesanal"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-[#e5b76e] p-5 text-[#183025]">
              <strong className="font-display text-2xl">Agenda tu diagnóstico</strong>
              <p className="text-sm">Orientación inicial sin costo</p>
            </div>
          </div>
          <div className="flex justify-between border-b border-black/10 px-5 py-3 text-xs text-black/55">
            <span>124 Me gusta</span>
            <span>18 comentarios · 9 veces compartido</span>
          </div>
          <div className="grid grid-cols-3 px-4 py-2 text-sm font-bold text-black/55">
            <button className="flex items-center justify-center gap-2 py-2">
              <Icon name="heart" />
              Me gusta
            </button>
            <button className="flex items-center justify-center gap-2 py-2">
              <Icon name="comment" />
              Comentar
            </button>
            <button className="flex items-center justify-center gap-2 py-2">
              <Icon name="send" />
              Compartir
            </button>
          </div>
        </article>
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
      {
        from: "bot",
        text: "Gracias por contarnos. Podemos revisar tu caso en una orientación inicial y recomendarte el mejor siguiente paso.",
      },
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
        <p className="section-label text-[#178c55]">Atención automatizada</p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Un chatbot que escucha, orienta y conecta.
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
            <p className="text-xs text-white/70">Empresa · en línea</p>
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
            {["Diagnóstico", "Elaboración de manuales", "Acompañamiento", "Medios de pago"].map((reply) => (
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
              ["whatsapp", "WhatsApp Bot", "Orientación directa"],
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
                    : "Chatbot de WhatsApp"}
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
