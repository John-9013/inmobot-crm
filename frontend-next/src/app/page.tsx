/**
 * Autor: John Edison Sarmiento Jaimes
 * Proyecto: InmoBot CRM - Panel principal
 */

import type { ReactNode } from "react";

type IconProps = {
  children: ReactNode;
  className?: string;
};

function Icon({ children, className = "size-5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

const leads = [
  {
    initials: "MR",
    name: "María Rodríguez",
    phone: "+57 310 555 0184",
    interest: "Apartamento · Laureles",
    budget: "$320M – $380M",
    stage: "Calificado",
    stageStyle: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    lastMessage: "Hace 4 min",
    avatarStyle: "bg-rose-100 text-rose-700",
  },
  {
    initials: "JC",
    name: "Julián Castro",
    phone: "+57 315 420 7621",
    interest: "Casa · Envigado",
    budget: "$500M – $620M",
    stage: "En contacto",
    stageStyle: "bg-sky-50 text-sky-700 ring-sky-600/15",
    lastMessage: "Hace 18 min",
    avatarStyle: "bg-sky-100 text-sky-700",
  },
  {
    initials: "VP",
    name: "Valentina Pérez",
    phone: "+57 300 812 4490",
    interest: "Apartamento · El Poblado",
    budget: "$700M – $850M",
    stage: "Visita agendada",
    stageStyle: "bg-violet-50 text-violet-700 ring-violet-600/15",
    lastMessage: "Hace 42 min",
    avatarStyle: "bg-violet-100 text-violet-700",
  },
  {
    initials: "AS",
    name: "Andrés Salazar",
    phone: "+57 320 601 3378",
    interest: "Proyecto · Sabaneta",
    budget: "$240M – $290M",
    stage: "Nuevo",
    stageStyle: "bg-amber-50 text-amber-700 ring-amber-600/15",
    lastMessage: "Hace 1 h",
    avatarStyle: "bg-amber-100 text-amber-700",
  },
  {
    initials: "LG",
    name: "Laura Gómez",
    phone: "+57 301 954 1162",
    interest: "Casa · Envigado",
    budget: "$420M – $510M",
    stage: "Seguimiento",
    stageStyle: "bg-orange-50 text-orange-700 ring-orange-600/15",
    lastMessage: "Hace 2 h",
    avatarStyle: "bg-teal-100 text-teal-700",
  },
];

const navigation = [
  {
    label: "Resumen",
    icon: (
      <>
        <rect height="7" rx="1.5" width="7" x="3.5" y="3.5" />
        <rect height="7" rx="1.5" width="7" x="13.5" y="3.5" />
        <rect height="7" rx="1.5" width="7" x="3.5" y="13.5" />
        <rect height="7" rx="1.5" width="7" x="13.5" y="13.5" />
      </>
    ),
    active: true,
  },
  {
    label: "Conversaciones",
    icon: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.5A7.5 7.5 0 1 1 20 11.5Z" />
        <path d="M8 10h8M8 13.5h5" />
      </>
    ),
  },
  {
    label: "Leads",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.5 3.5 0 0 1 0 6.8M18 15a5.2 5.2 0 0 1 3.5 5" />
      </>
    ),
  },
  {
    label: "Propiedades",
    icon: (
      <>
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
        <path d="M9 21v-8h6v8M8 9h.01M16 9h.01" />
      </>
    ),
  },
  {
    label: "Reportes",
    icon: (
      <>
        <path d="M4 19.5V12M10 19.5V5M16 19.5v-9M22 19.5H2" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f8fa] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col bg-[#111c2e] text-slate-300 lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-7">
          <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-400 text-[#102035]">
            <Icon className="size-[21px]">
              <path d="m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6" />
            </Icon>
          </div>
          <div>
            <div className="text-[17px] font-semibold tracking-tight text-white">
              Inmo<span className="text-emerald-400">Bot</span>
            </div>
            <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              CRM inmobiliario
            </div>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Espacio de trabajo
          </p>
          <nav aria-label="Navegación principal" className="space-y-1">
            {navigation.map((item) => (
              <a
                aria-current={item.active ? "page" : undefined}
                className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition ${
                  item.active
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
                }`}
                href="#"
                key={item.label}
              >
                <Icon className="size-[18px]">{item.icon}</Icon>
                {item.label}
                {item.label === "Conversaciones" && (
                  <span className="ml-auto rounded-md bg-emerald-400/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    8
                  </span>
                )}
              </a>
            ))}
          </nav>

          <p className="mb-3 mt-9 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Administración
          </p>
          <a
            className="flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-slate-100"
            href="#reglas"
          >
            <Icon className="size-[18px]">
              <path d="M12 3v3m0 12v3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M3 12h3m12 0h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
              <circle cx="12" cy="12" r="4" />
            </Icon>
            Reglas del agente
          </a>
        </div>

        <div className="mt-auto border-t border-white/[0.07] p-4">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d6e9e3] text-xs font-semibold text-[#285744]">
              JE
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-white">
                John Edison Sarmiento Jaimes
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Administrador · Demo local
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-10 flex h-[70px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 text-[13px]">
            <span className="font-medium text-slate-400">InmoBot CRM</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-700">Resumen</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Entorno de demostración
            </span>
            <button
              aria-label="Notificaciones"
              className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50"
              type="button"
            >
              <Icon className="size-[18px]">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
              </Icon>
            </button>
            <div className="flex size-8 items-center justify-center rounded-full bg-[#d6e9e3] text-[11px] font-semibold text-[#285744] lg:hidden">
              JE
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-slate-500">
                Sábado, 27 de diciembre de 2026
              </p>
              <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[32px]">
                Resumen general
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Esto es lo que sucede con tus prospectos hoy.
              </p>
            </div>
            <button
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-[#15765a] px-4 text-[13px] font-medium text-white shadow-sm shadow-emerald-900/10 transition hover:bg-[#11654c] sm:self-auto"
              type="button"
            >
              <Icon className="size-4">
                <path d="M12 5v14M5 12h14" />
              </Icon>
              Nueva conversación
            </button>
          </section>

          <section
            aria-label="Indicadores de leads"
            className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_5px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-500">
                  Leads totales
                </span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon className="size-[18px]">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M17 8h5m-2.5-2.5v5" />
                  </Icon>
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[29px] font-semibold tracking-[-0.04em]">
                  128
                </span>
                <span className="text-[11px] font-medium text-emerald-700">
                  +12.8%
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                respecto al mes anterior
              </p>
            </article>

            <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_5px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-500">
                  Nuevos hoy
                </span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <Icon className="size-[18px]">
                    <path d="M12 5v14M5 12h14" />
                  </Icon>
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[29px] font-semibold tracking-[-0.04em]">
                  8
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  prospectos
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                5 recibidos por WhatsApp
              </p>
            </article>

            <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_5px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-500">
                  En seguimiento
                </span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                  <Icon className="size-[18px]">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3.5 2" />
                  </Icon>
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[29px] font-semibold tracking-[-0.04em]">
                  24
                </span>
                <span className="text-[11px] font-medium text-violet-700">
                  activos
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                6 requieren atención hoy
              </p>
            </article>

            <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_5px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-500">
                  Visitas agendadas
                </span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Icon className="size-[18px]">
                    <rect height="17" rx="2" width="17" x="3.5" y="4.5" />
                    <path d="M8 2.5v4M16 2.5v4M3.5 10h17M8 14h3" />
                  </Icon>
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[29px] font-semibold tracking-[-0.04em]">
                  6
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  esta semana
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                Próxima visita: hoy, 10:30 a. m.
              </p>
            </article>
          </section>

          <section
            aria-labelledby="rules-heading"
            className="mt-8 rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_5px_rgba(15,23,42,0.025)]"
            id="reglas"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h2
                  className="text-sm font-semibold text-slate-800"
                  id="rules-heading"
                >
                  Reglas deterministas
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Protecciones activas antes de responder a un prospecto.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Sistema protegido
              </span>
            </div>
            <div className="grid divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <article className="flex items-start gap-3.5 px-5 py-5 sm:px-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <Icon className="size-[18px]">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </Icon>
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13px] font-medium text-slate-800">
                    Ventana de 24 horas
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Texto libre dentro de la ventana; plantilla aprobada fuera
                    de ella.
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-emerald-700">
                    ● Regla activa
                  </p>
                </div>
              </article>
              <article className="flex items-start gap-3.5 px-5 py-5 sm:px-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                  <Icon className="size-[18px]">
                    <rect height="16" rx="2.5" width="16" x="4" y="4" />
                    <path d="m8 12 2.5 2.5L16 9" />
                  </Icon>
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13px] font-medium text-slate-800">
                    Validación de identificación
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Acepta únicamente 11 dígitos numéricos consecutivos.
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-emerald-700">
                    ● Regla activa
                  </p>
                </div>
              </article>
              <article className="flex items-start gap-3.5 px-5 py-5 sm:px-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Icon className="size-[18px]">
                    <path d="M12 3 4 6v5c0 5 3.4 8.2 8 10 4.6-1.8 8-5 8-10V6l-8-3Z" />
                    <path d="M12 8v4m0 4h.01" />
                  </Icon>
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13px] font-medium text-slate-800">
                    Pausa por asesor humano
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    El bot detiene sus respuestas cuando un asesor toma el chat.
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-emerald-700">
                    ● Disponible
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section
            aria-labelledby="leads-heading"
            className="mt-8 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_5px_rgba(15,23,42,0.025)]"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h2
                  className="text-sm font-semibold text-slate-800"
                  id="leads-heading"
                >
                  Leads recientes
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Prospectos de ejemplo · datos locales de demostración
                </p>
              </div>
              <a
                className="inline-flex w-fit items-center gap-1 text-xs font-medium text-[#15765a] hover:text-[#105e47]"
                href="#leads-heading"
              >
                Ver todos
                <Icon className="size-3.5">
                  <path d="m9 18 6-6-6-6" />
                </Icon>
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="bg-slate-50/70 text-[10px] font-semibold uppercase tracking-[0.09em] text-slate-400">
                    <th className="px-6 py-3 font-medium">Prospecto</th>
                    <th className="px-4 py-3 font-medium">Interés</th>
                    <th className="px-4 py-3 font-medium">Presupuesto</th>
                    <th className="px-4 py-3 font-medium">Estado</th>
                    <th className="px-6 py-3 text-right font-medium">
                      Último mensaje
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map((lead) => (
                    <tr
                      className="transition hover:bg-slate-50/70"
                      key={lead.phone}
                    >
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${lead.avatarStyle}`}
                          >
                            {lead.initials}
                          </span>
                          <div>
                            <p className="whitespace-nowrap text-[12px] font-medium text-slate-800">
                              {lead.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {lead.phone}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[12px] text-slate-600">
                        {lead.interest}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[12px] text-slate-600">
                        {lead.budget}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium ring-1 ring-inset ${lead.stageStyle}`}
                        >
                          {lead.stage}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-right text-[11px] text-slate-500">
                        {lead.lastMessage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3">
              <p className="text-[11px] text-slate-400">
                Mostrando 5 de 128 prospectos
              </p>
              <p className="text-[11px] text-slate-400">
                Vista previa · Sin conexión a Supabase
              </p>
            </div>
          </section>

          <footer className="py-7 text-center text-[11px] text-slate-400">
            <span className="font-medium text-slate-500">
              InmoBot CRM
            </span>{" "}
            · Creado por John Edison Sarmiento Jaimes
          </footer>
        </main>
      </div>
    </div>
  );
}
