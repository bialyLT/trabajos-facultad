import { useEffect, useState } from 'react'

type Workshop = {
  name: string
  distance: string
  price: string
  rating: number
  services: string[]
  hours: string
  nextSlot: string
  eta: string
}

type ViewMode = 'customer' | 'owner'

type OwnerSection = 'ventas' | 'inventario' | 'diagnosticos' | 'clientes' | 'turnos'

type Route = '/' | '/hoja-de-vida'

type VehicleProfile = {
  brand: string
  model: string
  year: string
  plate: string
  vin: string
  engineNumber: string
  color: string
  currentMileage: string
  registeredAt: string
  status: string
}

type ServiceEvent = {
  id: string
  dateIn: string
  dateOut: string
  mileage: number
  serviceType: string
  reason: string
  diagnosis: string
  work: string[]
  parts: Array<{ name: string; quantity: number; code: string; brand: string }>
  fluids: string[]
  mechanic: string
  status: 'Pendiente' | 'En proceso' | 'Finalizada' | 'Cancelada'
  totalRepairTime: string
  laborCost: number
  partsCost: number
  totalCost: number
  warranty: string
  internalNotes: string
  customerNotes: string
  photos: string[]
  attachments: string[]
}

type Appointment = {
  id: string
  client: string
  car: string
  service: string
  time: string
  status: 'Confirmado' | 'En espera' | 'Reagendado'
}

const workshops: Workshop[] = [
  {
    name: 'Taller Norte',
    distance: '1.2 km',
    price: '$18.900',
    rating: 4.9,
    services: ['Cambio de aceite', 'Frenos', 'Scanner', 'Bateria'],
    hours: 'Lun a sab 8:00 - 20:00',
    nextSlot: 'Hoy 16:30',
    eta: '10 min de demora',
  },
  {
    name: 'Mecanica Central',
    distance: '2.4 km',
    price: '$24.500',
    rating: 4.8,
    services: ['Alineacion', 'Balanceo', 'Suspension', 'Refrigeracion'],
    hours: 'Lun a vie 9:00 - 19:00',
    nextSlot: 'Hoy 18:00',
    eta: '15 min de demora',
  },
  {
    name: 'Box Motor',
    distance: '3.1 km',
    price: '$32.000',
    rating: 4.7,
    services: ['Motor', 'Inyeccion', 'Diagnostico', 'Electronica'],
    hours: 'Todos los dias 8:30 - 21:00',
    nextSlot: 'Manana 09:15',
    eta: 'Retiro en 20 min',
  },
]

const ownerAppointments: Appointment[] = [
  {
    id: 'T-1024',
    client: 'Mariana Lopez',
    car: 'Fiat Cronos 2021',
    service: 'Diagnostico electronico',
    time: 'Hoy 15:30',
    status: 'Confirmado',
  },
  {
    id: 'T-1025',
    client: 'Federico Diaz',
    car: 'Volkswagen Gol 2019',
    service: 'Cambio de frenos',
    time: 'Hoy 17:00',
    status: 'En espera',
  },
  {
    id: 'T-1026',
    client: 'Sofia Torres',
    car: 'Renault Sandero 2020',
    service: 'Alineacion y balanceo',
    time: 'Manana 09:00',
    status: 'Reagendado',
  },
]

const vehicleProfile: VehicleProfile = {
  brand: 'Ford',
  model: 'Focus SE',
  year: '2020',
  plate: 'AF 482 QZ',
  vin: '8AF1ZC9M4LJ240871',
  engineNumber: 'FNK-2.0-44871',
  color: 'Gris grafito',
  currentMileage: '68.420 km',
  registeredAt: '18/03/2021',
  status: 'Activo',
}

const serviceEvents: ServiceEvent[] = [
  {
    id: 'HV-2026-07',
    dateIn: '2026-07-12',
    dateOut: '2026-07-12',
    mileage: 68420,
    serviceType: 'Inspección',
    reason: 'Control preventivo por ruidos leves en tren delantero.',
    diagnosis: 'Desgaste leve en bujes y pastillas delanteras con lubricación insuficiente.',
    work: ['Inspección completa del tren delantero', 'Alineación y balanceo', 'Revisión de frenos'],
    parts: [
      { name: 'Pastillas delanteras', quantity: 1, code: 'FR-221', brand: 'Brembo' },
      { name: 'Grasa multipropósito', quantity: 1, code: 'LUB-004', brand: 'Shell' },
    ],
    fluids: ['Líquido de frenos completado'],
    mechanic: 'Diego R.',
    status: 'Finalizada',
    totalRepairTime: '2h 15m',
    laborCost: 18500,
    partsCost: 42100,
    totalCost: 60600,
    warranty: '30 días sobre alineación y balanceo',
    internalNotes: 'Se recomienda controlar bujes en próxima visita.',
    customerNotes: 'Vehículo entregado sin vibraciones y con volante centrado.',
    photos: ['Antes del ajuste', 'Después del ajuste'],
    attachments: ['Informe de inspección.pdf', 'Checklist de seguridad.pdf'],
  },
  {
    id: 'HV-2026-05',
    dateIn: '2026-05-03',
    dateOut: '2026-05-03',
    mileage: 64480,
    serviceType: 'Mantenimiento',
    reason: 'Servicio programado por kilometraje.',
    diagnosis: 'Aceite degradado, filtro de aceite saturado y filtro de aire con suciedad media.',
    work: ['Cambio de aceite', 'Cambio de filtro de aceite', 'Cambio de filtro de aire'],
    parts: [
      { name: 'Filtro de aceite', quantity: 1, code: 'FO-117', brand: 'Mann' },
      { name: 'Filtro de aire', quantity: 1, code: 'FA-442', brand: 'Bosch' },
    ],
    fluids: ['Aceite 5W-30 sintético'],
    mechanic: 'Lucía M.',
    status: 'Finalizada',
    totalRepairTime: '1h 05m',
    laborCost: 12000,
    partsCost: 28700,
    totalCost: 40700,
    warranty: 'Sin garantía extendida',
    internalNotes: 'Actualizar recordatorio de próximo service a 7.500 km.',
    customerNotes: 'Se entregó con niveles verificados y sin fugas.',
    photos: ['Filtro retirado', 'Aceite nuevo'],
    attachments: ['Factura service mayo.pdf'],
  },
  {
    id: 'HV-2026-03',
    dateIn: '2026-03-20',
    dateOut: '2026-03-21',
    mileage: 61210,
    serviceType: 'Reparación',
    reason: 'Frenado irregular y pedal con vibración.',
    diagnosis: 'Discos delanteros alabeados y desgaste prematuro de pastillas.',
    work: ['Rectificación de discos', 'Cambio de pastillas delanteras', 'Purgado de circuito'],
    parts: [
      { name: 'Discos delanteros', quantity: 2, code: 'DC-810', brand: 'TRW' },
      { name: 'Pastillas delanteras', quantity: 1, code: 'FR-220', brand: 'Brembo' },
    ],
    fluids: ['Líquido de frenos DOT 4'],
    mechanic: 'Marcos P.',
    status: 'Finalizada',
    totalRepairTime: '1d 3h',
    laborCost: 24500,
    partsCost: 68400,
    totalCost: 92900,
    warranty: '90 días sobre repuestos instalados',
    internalNotes: 'Controlar asentamiento de frenos a los 500 km.',
    customerNotes: 'Prueba de ruta satisfactoria, sin ruidos al frenar.',
    photos: ['Discos usados', 'Sistema terminado'],
    attachments: ['Presupuesto frenos.pdf', 'Informe de diagnóstico.pdf'],
  },
  {
    id: 'HV-2025-11',
    dateIn: '2025-11-02',
    dateOut: '2025-11-02',
    mileage: 54880,
    serviceType: 'Diagnóstico',
    reason: 'Dificultad de arranque en frío y testigo de batería.',
    diagnosis: 'Batería con tensión baja y terminales sulfatados.',
    work: ['Test de batería', 'Limpieza de bornes', 'Carga de batería'],
    parts: [
      { name: 'Terminal positivo', quantity: 1, code: 'BT-003', brand: 'Heliar' },
    ],
    fluids: [],
    mechanic: 'Sofía G.',
    status: 'Finalizada',
    totalRepairTime: '50m',
    laborCost: 8600,
    partsCost: 9400,
    totalCost: 18000,
    warranty: '15 días de revisión',
    internalNotes: 'Recomendar cambio de batería si persiste la caída de tensión.',
    customerNotes: 'El vehículo arrancó normalmente luego de la intervención.',
    photos: ['Terminal sulfatado'],
    attachments: ['Diagnóstico batería.pdf'],
  },
  {
    id: 'HV-2025-08',
    dateIn: '2025-08-18',
    dateOut: '2025-08-19',
    mileage: 49940,
    serviceType: 'Mantenimiento',
    reason: 'Revisión general por viaje largo.',
    diagnosis: 'Amortiguadores delanteros con fatiga moderada y alineación fuera de punto.',
    work: ['Alineación', 'Balanceo', 'Control de suspensión'],
    parts: [
      { name: 'Kit de fijaciones', quantity: 1, code: 'SP-018', brand: 'Sachs' },
    ],
    fluids: ['Refrigerante completado'],
    mechanic: 'Diego R.',
    status: 'Finalizada',
    totalRepairTime: '1d 1h',
    laborCost: 19600,
    partsCost: 12100,
    totalCost: 31700,
    warranty: '30 días en alineación',
    internalNotes: 'Próximo control de suspensión en 10.000 km.',
    customerNotes: 'Dirección más estable y sin desvío.',
    photos: ['Antes de alinear', 'Después de alinear'],
    attachments: ['Orden de trabajo agosto.pdf'],
  },
]

const serviceTypeOptions = ['Todos', 'Mantenimiento', 'Reparación', 'Diagnóstico', 'Garantía', 'Inspección']
const mechanicOptions = ['Todos', 'Diego R.', 'Lucía M.', 'Marcos P.', 'Sofía G.']
const statusOptions = ['Todos', 'Pendiente', 'En proceso', 'Finalizada', 'Cancelada']

const summaryCards = [
  { label: 'Visitas al taller', value: '12', detail: 'Desde el alta del vehículo' },
  { label: 'Total invertido', value: '$1.284.400', detail: 'Mantenimiento y reparaciones' },
  { label: 'Promedio por visita', value: '$107.033', detail: 'Costo promedio registrado' },
  { label: 'Km entre servicios', value: '4.930 km', detail: 'Promedio histórico' },
  { label: 'Último servicio', value: 'Inspección', detail: '12/07/2026 · 68.420 km' },
  { label: 'Próximo mantenimiento', value: '7.500 km', detail: 'O 60 días, lo que ocurra primero' },
  { label: 'Componente más reparado', value: 'Frenos', detail: 'Pastillas, discos y purgado' },
  { label: 'Tiempo promedio en taller', value: '1d 2h', detail: 'Duración media de las órdenes' },
]

function getRouteFromPathname(pathname: string): Route {
  return pathname.startsWith('/hoja-de-vida') ? '/hoja-de-vida' : '/'
}

function formatMoney(amount: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDateLabel(dateValue: string) {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue))
}

function statusClasses(status: Appointment['status']) {
  if (status === 'Confirmado') {
    return 'bg-emerald-100 text-emerald-700'
  }
  if (status === 'En espera') {
    return 'bg-amber-100 text-amber-700'
  }
  return 'bg-slate-200 text-slate-700'
}

function orderStatusClasses(status: ServiceEvent['status']) {
  if (status === 'Finalizada') {
    return 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200'
  }
  if (status === 'En proceso') {
    return 'bg-amber-100 text-amber-800 ring-1 ring-amber-200'
  }
  if (status === 'Pendiente') {
    return 'bg-sky-100 text-sky-800 ring-1 ring-sky-200'
  }
  return 'bg-rose-100 text-rose-800 ring-1 ring-rose-200'
}

function vehicleTimelineIcon(serviceType: string) {
  if (serviceType === 'Mantenimiento') {
    return 'M'
  }
  if (serviceType === 'Reparación') {
    return 'R'
  }
  if (serviceType === 'Diagnóstico') {
    return 'D'
  }
  if (serviceType === 'Inspección') {
    return 'I'
  }
  return 'G'
}

function RouteShell({
  currentRoute,
  onNavigate,
}: {
  currentRoute: Route
  onNavigate: (route: Route) => void
}) {
  if (currentRoute === '/hoja-de-vida') {
    return <VehicleHistoryView onNavigate={onNavigate} />
  }

  return <HomeView onNavigate={onNavigate} />
}

function HomeView({ onNavigate }: { onNavigate: (route: Route) => void }) {
  const [viewMode, setViewMode] = useState<ViewMode>('customer')
  const [openWorkshop, setOpenWorkshop] = useState<string | null>(null)
  const [ownerSection, setOwnerSection] = useState<OwnerSection>('ventas')

  if (viewMode === 'owner') {
    return (
      <main className="min-h-screen bg-slate-950 p-4 md:p-6">
        <div className="mx-auto grid w-full max-w-7xl gap-4 lg:grid-cols-[260px_1fr] lg:gap-6">
          <aside className="flex flex-col rounded-3xl border border-white/10 bg-slate-900 p-5 text-slate-100 shadow-xl md:p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-400">
                Panel de control
              </p>
              <h1 className="mt-2 text-lg font-black leading-tight text-white">
                Mariano Perez
              </h1>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {[
                'ventas',
                'inventario',
                'diagnosticos',
                'clientes',
                'turnos',
              ].map((section) => {
                const isActive = ownerSection === section
                return (
                  <button
                    key={section}
                    type="button"
                    onClick={() => setOwnerSection(section as OwnerSection)}
                    className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold capitalize transition ${
                      isActive
                        ? 'bg-white text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {section}
                  </button>
                )
              })}
            </nav>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <strong className="block text-sm font-bold text-white">Mariano Perez</strong>
                <span className="mt-1 block text-sm text-slate-300">mariano.perez@mail.com</span>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('customer')}
                className="mt-3 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
              >
                Cerrar sesion
              </button>
            </div>
          </aside>

          <div className="flex flex-col gap-4 md:gap-6">
            <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <article className="rounded-2xl border border-white/10 bg-slate-900 p-4 text-slate-100">
                <strong className="text-2xl font-black">18</strong>
                <p className="mt-1 text-sm text-slate-300">turnos del dia</p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-slate-900 p-4 text-slate-100">
                <strong className="text-2xl font-black">4</strong>
                <p className="mt-1 text-sm text-slate-300">diagnosticos pendientes</p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-slate-900 p-4 text-slate-100">
                <strong className="text-2xl font-black">92%</strong>
                <p className="mt-1 text-sm text-slate-300">ocupacion de agenda</p>
              </article>
            </section>

            <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 md:p-6">
                <div className="mb-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-full bg-cyan-300/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Turnos
                    </span>
                    <h2 className="mt-2 text-2xl font-extrabold text-white">Agenda de hoy</h2>
                  </div>
                  <button
                    type="button"
                    className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
                  >
                    Exportar agenda
                  </button>
                </div>

                <div className="grid gap-3">
                  {ownerAppointments.map((appointment) => (
                    <article
                      key={appointment.id}
                      className="flex flex-col gap-3 rounded-2xl border border-slate-700 bg-slate-800 p-4 md:flex-row md:items-start md:justify-between"
                    >
                      <div>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusClasses(appointment.status)}`}
                        >
                          {appointment.status}
                        </span>
                        <h3 className="mt-2 text-lg font-bold text-white">{appointment.client}</h3>
                        <p className="mt-1 text-sm text-slate-300">
                          {appointment.car} · {appointment.service}
                        </p>
                      </div>
                      <div className="text-left md:text-right">
                        <strong className="block text-base font-bold text-white">{appointment.time}</strong>
                        <span className="mt-1 block text-xs text-slate-400">{appointment.id}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="rounded-3xl border border-white/10 bg-slate-900 p-5 md:p-6">
                <span className="inline-flex rounded-full bg-rose-300/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-300">
                  Diagnostico
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-white">Realizar diagnostico</h2>
                <p className="mt-3 text-sm text-slate-300">
                  Seccion activa: {ownerSection}. Revisa escaneo, sintomas y prioridad para decidir el siguiente paso.
                </p>

                <div className="mt-4 grid gap-2 rounded-2xl border border-slate-700 bg-slate-800 p-4 text-sm">
                  <div>
                    <span className="text-slate-400">Vehiculo</span>
                    <strong className="mt-1 block text-white">Fiat Cronos 2021</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Falla detectada</span>
                    <strong className="mt-1 block text-white">Testigo de motor activo</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Prioridad</span>
                    <strong className="mt-1 block text-white">Alta</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-4 w-full rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Iniciar diagnostico
                </button>
              </aside>
            </section>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-slate-100 p-3 md:p-4">
      <div className="mx-auto w-full max-w-6xl">
        <header className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-xl backdrop-blur md:flex-row md:items-center md:justify-between md:p-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-orange-700">
              Plataforma de talleres mecanicos
            </p>
            <h1 className="mt-1 text-xl font-black text-slate-900 md:text-3xl">
              Reserva turnos y consulta historiales del vehiculo
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/hoja-de-vida')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Hoja de vida
            </button>
            <button
              type="button"
              onClick={() => setViewMode('owner')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Ir al panel del duenio
            </button>
          </div>
        </header>

        <section className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl md:p-5">
            <span className="inline-flex rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-700">
              Reserva de talleres mecanicos
            </span>
            <h2 className="mt-2 max-w-xl text-2xl font-black leading-tight text-slate-900 md:text-4xl">
              Pedi un taller como si solicitaras un Uber.
            </h2>
            <p className="mt-2 max-w-2xl text-xs text-slate-600 md:text-sm">
              Busca talleres cercanos, compara precios, servicios, horarios y turnos
              disponibles en una interfaz clara y responsive.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 md:grid-cols-[1fr_1fr_auto]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Que necesita tu auto
                </span>
                <strong className="mt-1 block text-sm text-slate-900 md:text-base">Diagnostico completo</strong>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Ubicacion
                </span>
                <strong className="mt-1 block text-sm text-slate-900 md:text-base">Posadas, Misiones</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl md:p-5">
          <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-700">
                Talleres cercanos
              </span>
              <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 md:text-3xl">
                Elegi un taller y reserva turno
              </h2>
            </div>
            <button
              type="button"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Ver mapa completo
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
            {workshops.map((workshop) => {
              const isOpen = openWorkshop === workshop.name
              return (
                <article
                  key={workshop.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{workshop.name}</h3>
                      <p className="text-xs text-slate-600">
                        {workshop.distance} · {workshop.rating} estrellas
                      </p>
                    </div>
                    <strong className="text-sm font-bold text-slate-900 md:text-base">{workshop.price}</strong>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {workshop.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenWorkshop((current) =>
                          current === workshop.name ? null : workshop.name,
                        )
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 md:text-sm"
                    >
                      {isOpen ? 'Ocultar opciones' : 'Desplegar opciones'}
                    </button>
                    {isOpen ? (
                      <dl className="mt-2 space-y-1 text-xs md:text-sm">
                        <div>
                          <dt className="inline font-semibold text-slate-700">Horario: </dt>
                          <dd className="inline text-slate-600">{workshop.hours}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-slate-700">Proximo turno: </dt>
                          <dd className="inline text-slate-600">{workshop.nextSlot}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-slate-700">Estado: </dt>
                          <dd className="inline text-slate-600">{workshop.eta}</dd>
                        </div>
                      </dl>
                    ) : null}

                    <button
                      type="button"
                      className="rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90 md:text-sm"
                    >
                      Reservar turno
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}

function VehicleHistoryView({ onNavigate }: { onNavigate: (route: Route) => void }) {
  const [search, setSearch] = useState('')
  const [serviceType, setServiceType] = useState('Todos')
  const [mechanic, setMechanic] = useState('Todos')
  const [status, setStatus] = useState('Todos')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [mileageFrom, setMileageFrom] = useState('')
  const [mileageTo, setMileageTo] = useState('')
  const [openEventId, setOpenEventId] = useState<string | null>(serviceEvents[0]?.id ?? null)

  const filteredEvents = serviceEvents.filter((event) => {
    const haystack = [
      event.serviceType,
      event.reason,
      event.diagnosis,
      event.work.join(' '),
      event.parts.map((part) => `${part.name} ${part.brand} ${part.code}`).join(' '),
      event.fluids.join(' '),
      event.mechanic,
      event.status,
      event.internalNotes,
      event.customerNotes,
      event.attachments.join(' '),
    ]
      .join(' ')
      .toLowerCase()

    const query = search.trim().toLowerCase()
    const eventDate = new Date(event.dateIn).getTime()
    const minDate = dateFrom ? new Date(dateFrom).getTime() : null
    const maxDate = dateTo ? new Date(dateTo).getTime() : null
    const minMileage = mileageFrom ? Number(mileageFrom) : null
    const maxMileage = mileageTo ? Number(mileageTo) : null

    return (
      (!query || haystack.includes(query)) &&
      (serviceType === 'Todos' || event.serviceType === serviceType) &&
      (mechanic === 'Todos' || event.mechanic === mechanic) &&
      (status === 'Todos' || event.status === status) &&
      (minDate === null || eventDate >= minDate) &&
      (maxDate === null || eventDate <= maxDate) &&
      (minMileage === null || event.mileage >= minMileage) &&
      (maxMileage === null || event.mileage <= maxMileage)
    )
  })

  const totalSpent = serviceEvents.reduce((sum, event) => sum + event.totalCost, 0)
  const averageSpent = Math.round(totalSpent / serviceEvents.length)

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.22),_transparent_32%),linear-gradient(180deg,_#fff8ef_0%,_#f1f5f9_52%,_#e2e8f0_100%)] p-3 md:p-4 print:bg-white">
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-4 md:gap-6">
        <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-2xl">
          <div className="grid gap-0 lg:grid-cols-12">
            <div className="relative overflow-hidden p-5 md:p-6 lg:col-span-7 xl:p-7">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(249,115,22,0.4),_rgba(15,23,42,0.1)_40%,_rgba(14,165,233,0.15)_100%)]" />
              <div className="relative flex min-w-0 flex-col gap-3 md:gap-4">
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.35em] text-orange-200">
                    Hoja de vida del vehiculo
                  </span>
                  <div className="flex min-w-0 flex-wrap gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
                    >
                      Volver al inicio
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                    >
                      Exportar PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="rounded-xl border border-white/15 bg-slate-900/60 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                    >
                      Imprimir
                    </button>
                  </div>
                </div>

                <div className="max-w-4xl">
                  <h1 className="text-balance text-3xl font-black tracking-tight text-white md:text-[2.7rem] md:leading-[1.05] xl:text-[3.1rem]">
                    Historial completo de mantenimiento, reparaciones y eventos del vehículo.
                  </h1>
                  <p className="mt-2 max-w-3xl text-pretty text-sm leading-6 text-slate-200 md:text-base">
                    La línea de tiempo reúne cada visita al taller desde el alta en el sistema, con filtros
                    por servicio, fecha, kilometraje, mecánico y estado para revisar todo el recorrido del auto.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-6">
                  {summaryCards.slice(0, 6).map((card) => (
                    <article key={card.label} className="min-w-0 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">{card.label}</p>
                      <strong className="mt-2 block min-w-0 text-lg font-black leading-tight text-white text-balance">
                        {card.value}
                      </strong>
                      <span className="mt-1 block min-w-0 text-xs leading-5 text-slate-300 text-pretty">
                        {card.detail}
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <aside className="border-t border-white/10 bg-white p-5 text-slate-900 lg:col-span-5 lg:border-l lg:border-t-0 md:p-6 xl:p-7 print:border-slate-200">
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                {[
                  ['Marca', vehicleProfile.brand],
                  ['Modelo', vehicleProfile.model],
                  ['Año', vehicleProfile.year],
                  ['Patente', vehicleProfile.plate],
                  ['VIN', vehicleProfile.vin],
                  ['Motor', vehicleProfile.engineNumber],
                  ['Color', vehicleProfile.color],
                  ['Kilometraje actual', vehicleProfile.currentMileage],
                  ['Alta en el sistema', vehicleProfile.registeredAt],
                  ['Estado', vehicleProfile.status],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">
                      {label}
                    </span>
                    <strong className="mt-2 block min-w-0 text-sm font-bold leading-snug text-slate-900 md:text-base text-balance">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 md:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-700">Resumen económico</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <span className="text-xs text-emerald-800">Total invertido</span>
                    <strong className="mt-2 block min-w-0 text-lg font-black leading-tight text-emerald-950 text-balance">
                      {formatMoney(totalSpent)}
                    </strong>
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-emerald-800">Promedio por visita</span>
                    <strong className="mt-2 block min-w-0 text-lg font-black leading-tight text-emerald-950 text-balance">
                      {formatMoney(averageSpent)}
                    </strong>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl md:p-5 lg:col-span-4 print:border-slate-200 print:shadow-none">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-orange-700">Filtros</p>
                <h2 className="mt-1 text-2xl font-black text-slate-950 text-balance">Buscar y acotar el historial</h2>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {filteredEvents.length} eventos
              </span>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Buscar por palabra clave
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Diagnóstico, repuesto, mecánico, observación..."
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Tipo de servicio
                <select
                  value={serviceType}
                  onChange={(event) => setServiceType(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                >
                  {serviceTypeOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Mecánico responsable
                <select
                  value={mechanic}
                  onChange={(event) => setMechanic(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                >
                  {mechanicOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Estado de la orden
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                >
                  {statusOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Desde fecha
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(event) => setDateFrom(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Hasta fecha
                <input
                  type="date"
                  value={dateTo}
                  onChange={(event) => setDateTo(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Kilometraje mínimo
                <input
                  type="number"
                  value={mileageFrom}
                  onChange={(event) => setMileageFrom(event.target.value)}
                  placeholder="0"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Kilometraje máximo
                <input
                  type="number"
                  value={mileageTo}
                  onChange={(event) => setMileageTo(event.target.value)}
                  placeholder="100000"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-400"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-4">
            {summaryCards.slice(4).map((card) => (
              <article key={card.label} className="min-w-0 rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">{card.label}</p>
                <strong className="mt-2 block min-w-0 text-xl font-black leading-tight text-slate-950 text-balance">
                  {card.value}
                </strong>
                <span className="mt-1 block min-w-0 text-sm leading-5 text-slate-600 text-pretty">{card.detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl md:p-6 print:border-slate-200 print:shadow-none">
          <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-orange-700">Timeline</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950 md:text-3xl text-balance">
                Historial cronológico del vehículo
              </h2>
            </div>
            <p className="text-sm text-slate-600 text-balance">
              Más reciente primero · {filteredEvents.length} registros visibles de {serviceEvents.length}
            </p>
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-12">
            {filteredEvents.map((event, index) => {
              const isOpen = openEventId === event.id
              return (
                <article key={event.id} className="relative min-w-0 pl-5 xl:col-span-12">
                  {index !== filteredEvents.length - 1 ? (
                    <span className="absolute left-[11px] top-10 h-full w-px bg-slate-200" />
                  ) : null}
                  <span className="absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-[10px] font-black text-white ring-4 ring-orange-100">
                    {vehicleTimelineIcon(event.serviceType)}
                  </span>

                  <div className="min-w-0 overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-50 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setOpenEventId((current) => (current === event.id ? null : event.id))}
                      className="flex w-full min-w-0 flex-col gap-3 p-4 text-left md:flex-row md:items-center md:justify-between md:p-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-orange-700">
                            {event.serviceType}
                          </span>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${orderStatusClasses(event.status)}`}>
                            {event.status}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-black text-slate-950 text-balance">
                          {formatDateLabel(event.dateIn)} · {event.reason}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600 text-pretty">
                          {event.mechanic} · {event.mileage.toLocaleString('es-AR')} km · Costo total {formatMoney(event.totalCost)}
                        </p>
                      </div>
                      <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                        <div className="min-w-0 text-left md:text-right">
                          <strong className="block min-w-0 text-sm font-black text-slate-950 text-balance">Ingreso {formatDateLabel(event.dateIn)}</strong>
                          <span className="block min-w-0 text-pretty">Egreso {formatDateLabel(event.dateOut)}</span>
                        </div>
                        <span className="shrink-0 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                          {isOpen ? 'Ocultar' : 'Ver detalle'}
                        </span>
                      </div>
                    </button>

                    {isOpen ? (
                      <div className="border-t border-slate-200 bg-white p-4 md:p-5">
                        <div className="grid gap-4 xl:grid-cols-12">
                          <div className="grid min-w-0 gap-4 xl:col-span-8">
                            <section>
                              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">
                                Diagnóstico y trabajos
                              </h4>
                              <p className="mt-2 text-sm leading-6 text-slate-700 text-pretty">{event.diagnosis}</p>
                              <ul className="mt-3 grid gap-2 text-sm text-slate-700">
                                {event.work.map((workItem) => (
                                  <li key={workItem} className="min-w-0 rounded-xl bg-slate-50 px-3 py-2 text-pretty">
                                    {workItem}
                                  </li>
                                ))}
                              </ul>
                            </section>

                            <section className="grid gap-3 sm:grid-cols-2">
                              <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">Repuestos utilizados</h4>
                                <div className="mt-2 space-y-2 text-sm text-slate-700">
                                  {event.parts.map((part) => (
                                    <div key={`${part.code}-${part.name}`} className="min-w-0 rounded-xl bg-white p-3">
                                      <strong className="block min-w-0 text-slate-950 text-balance">{part.name}</strong>
                                      <span className="block min-w-0 text-xs text-slate-500 text-pretty">
                                        Cantidad {part.quantity} · Código {part.code} · Marca {part.brand}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">Fluidos reemplazados</h4>
                                <div className="mt-2 flex min-w-0 flex-wrap gap-2 text-sm text-slate-700">
                                  {event.fluids.length ? event.fluids.map((fluid) => (
                                    <span key={fluid} className="max-w-full rounded-full bg-white px-3 py-1 break-words">
                                      {fluid}
                                    </span>
                                  )) : (
                                    <span className="rounded-full bg-white px-3 py-1 text-slate-400">
                                      Sin reemplazo de fluidos
                                    </span>
                                  )}
                                </div>
                              </div>
                            </section>
                          </div>

                          <aside className="grid min-w-0 gap-3 xl:col-span-4">
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">Resumen financiero</h4>
                              <div className="mt-3 grid grid-cols-2 gap-4">
                                <div className="min-w-0">
                                  <span className="text-xs text-slate-500">Mano de obra</span>
                                  <strong className="mt-2 block min-w-0 text-base font-black leading-tight text-slate-950 text-balance">
                                    {formatMoney(event.laborCost)}
                                  </strong>
                                </div>
                                <div className="min-w-0">
                                  <span className="text-xs text-slate-500">Repuestos</span>
                                  <strong className="mt-2 block min-w-0 text-base font-black leading-tight text-slate-950 text-balance">
                                    {formatMoney(event.partsCost)}
                                  </strong>
                                </div>
                                <div className="col-span-2 rounded-xl bg-slate-950 px-4 py-4 text-white">
                                  <span className="text-xs uppercase tracking-[0.3em] text-slate-300">Total</span>
                                  <strong className="mt-2 block min-w-0 text-2xl font-black leading-tight text-balance">
                                    {formatMoney(event.totalCost)}
                                  </strong>
                                </div>
                              </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">Datos de la orden</h4>
                              <dl className="mt-3 grid gap-3">
                                <div>
                                  <dt className="text-xs text-slate-500">Tiempo total</dt>
                                  <dd className="min-w-0 font-semibold text-slate-950 text-balance">{event.totalRepairTime}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs text-slate-500">Garantía</dt>
                                  <dd className="min-w-0 font-semibold text-slate-950 text-balance">{event.warranty}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs text-slate-500">Observaciones internas</dt>
                                  <dd className="min-w-0 font-semibold text-slate-950 text-pretty">{event.internalNotes}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs text-slate-500">Observaciones al cliente</dt>
                                  <dd className="min-w-0 font-semibold text-slate-950 text-pretty">{event.customerNotes}</dd>
                                </div>
                              </dl>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 text-balance">Adjuntos</h4>
                              <div className="mt-3 flex min-w-0 flex-wrap gap-2">
                                {[...event.photos, ...event.attachments].map((item) => (
                                  <span key={item} className="max-w-full rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 break-words">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </aside>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </article>
              )
            })}

            {filteredEvents.length === 0 ? (
              <div className="rounded-[1.6rem] border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
                No hay eventos que coincidan con los filtros actuales.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}

function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>(() => getRouteFromPathname(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromPathname(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = (route: Route) => {
    if (route === currentRoute) {
      return
    }

    window.history.pushState({}, '', route)
    setCurrentRoute(route)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <RouteShell currentRoute={currentRoute} onNavigate={handleNavigate} />
}

export default App
