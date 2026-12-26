import { Head } from '@inertiajs/react';

const navItems = [
    { label: 'Visão Geral', icon: '▦', active: true },
    { label: 'Frotas e Veículos', icon: '🚚', active: false },
    { label: 'Rastreios e GPS', icon: '⌖', active: false },
    { label: 'Cargas e Pedidos', icon: '▣', active: false },
    { label: 'Motoristas', icon: '◎', active: false },
    { label: 'Ocorrências', icon: '⚠', active: false },
    { label: 'Relatórios e Custos', icon: '↗', active: false },
    { label: 'Configurações', icon: '⚙', active: false },
];

const fleetOccupation = [
    { label: 'Carretas', percent: 92, color: 'bg-teal-300' },
    { label: 'Trucks', percent: 78, color: 'bg-teal-400' },
    { label: 'VUCs', percent: 64, color: 'bg-cyan-400' },
    { label: 'Vans', percent: 48, color: 'bg-emerald-400' },
];

const deliveryStats = [
    { label: '72% Concluídas', color: 'bg-emerald-400' },
    { label: '5% Atrasadas', color: 'bg-rose-400' },
    { label: '21% Em Trânsito', color: 'bg-amber-400' },
    { label: '2% Canceladas', color: 'bg-slate-400' },
];

const recentTrips = [
    {
        id: 'V-1042',
        vehicle: 'Scania R450',
        driver: 'Roberto Silva',
        route: 'CD Guarulhos › Rio de Janeiro',
        status: 'Em Trânsito',
        statusStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
        progress: 68,
        barColor: 'bg-emerald-400',
        eta: '12:45',
    },
    {
        id: 'V-1043',
        vehicle: 'Volvo FH460',
        driver: 'Carlos Mendes',
        route: 'CD Curitiba › Porto Alegre',
        status: 'Em Trânsito',
        statusStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
        progress: 35,
        barColor: 'bg-teal-400',
        eta: '15:30',
    },
    {
        id: 'V-1044',
        vehicle: 'MB Accelo',
        driver: 'Marcos Torres',
        route: 'CD Osasco › São Paulo',
        status: 'Última Milha',
        statusStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
        progress: 88,
        barColor: 'bg-amber-400',
        eta: '11:15',
    },
    {
        id: 'V-1045',
        vehicle: 'Scania G420',
        driver: 'André Ferreira',
        route: 'CD Belo Horizonte › Vitória',
        status: 'Carregando',
        statusStyle: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
        progress: 12,
        barColor: 'bg-cyan-400',
        eta: '14:00',
    },
];

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard Operacional • Vértice" />
            <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
                <img
                    src="/images/FundoLogin.jpg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
                />
                <div className="absolute inset-0 bg-slate-950/80" />

                <div className="relative z-10 flex min-h-screen flex-col gap-4 p-4 sm:p-5">
                    {/* Topbar flutuante */}
                    <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 shadow-xl backdrop-blur-xl sm:px-6">
                        <a
                            href="/dashboard"
                            className="flex items-center gap-3 pr-2"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400 text-base font-bold text-slate-950">
                                V
                            </span>
                            <div className="leading-tight">
                                <p className="text-sm font-semibold tracking-[0.14em]">
                                    VÉRTICE
                                </p>
                                <p className="text-[10px] tracking-wider text-slate-400 uppercase">
                                    Logística e Gestão
                                </p>
                            </div>
                        </a>

                        {/* Barra de busca */}
                        <div className="order-3 flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 sm:order-2 sm:max-w-md sm:flex-1">
                            <span className="text-xs text-slate-400">⌕</span>
                            <input
                                type="text"
                                placeholder="Pesquisar veículos, motoristas, rotas, NF-e..."
                                className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:text-sm"
                            />
                        </div>

                        {/* Ações direita */}
                        <div className="order-2 ml-auto flex items-center gap-3 sm:order-3">
                            <button
                                type="button"
                                className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                            >
                                + Nova Viagem
                            </button>
                            <div className="flex items-center gap-2.5 pl-1">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-600 text-xs font-bold text-slate-950">
                                    FC
                                </div>
                                <div className="hidden leading-tight md:block">
                                    <p className="text-xs font-medium">
                                        Franz Carlo
                                    </p>
                                    <p className="text-[11px] text-slate-400">
                                        Operador
                                    </p>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Corpo: Sidebar + Conteúdo */}
                    <div className="flex flex-1 gap-4">
                        {/* Sidebar flutuante */}
                        <aside className="hidden w-60 shrink-0 flex-col rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-xl backdrop-blur-xl lg:flex">
                            <nav className="space-y-1.5">
                                {navItems.map((item) => (
                                    <button
                                        key={item.label}
                                        type="button"
                                        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                                            item.active
                                                ? 'border border-teal-400/30 bg-teal-400/15 font-medium text-teal-200'
                                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="w-4 text-center text-xs"
                                        >
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </button>
                                ))}
                            </nav>

                            <div className="mt-auto border-t border-white/10 pt-4">
                                <div className="flex items-center gap-3 px-1">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-600 text-xs font-bold text-slate-950">
                                        FC
                                    </div>
                                    <div className="min-w-0 leading-tight">
                                        <p className="truncate text-sm font-medium">
                                            Franz Carlo
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Operador
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Área Principal */}
                        <div className="flex min-w-0 flex-1 flex-col gap-4">
                            {/* Título */}
                            <div className="px-1 pt-1">
                                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                    Dashboard Operacional •{' '}
                                    <span className="text-teal-300">
                                        Vértice
                                    </span>
                                </h1>
                                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                                    26 de dezembro, 2026
                                </p>
                            </div>

                            {/* 4 KPIs */}
                            <section
                                aria-label="Indicadores operacionais"
                                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                            >
                                {/* Frota em Trânsito */}
                                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Frota em Trânsito
                                    </p>
                                    <div className="mt-3 flex items-baseline justify-between gap-2">
                                        <p className="text-2xl font-semibold">
                                            42{' '}
                                            <span className="text-sm font-normal text-slate-400">
                                                / 50 Veículos
                                            </span>
                                        </p>
                                        <span className="text-xs font-medium text-emerald-300">
                                            84% ativo
                                        </span>
                                    </div>
                                    <div className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                        <div className="h-full w-[72%] bg-emerald-400" />
                                        <div className="h-full w-[12%] bg-amber-400" />
                                    </div>
                                    <p className="mt-2.5 text-xs text-slate-500">
                                        8 em manutenção/reserva
                                    </p>
                                </article>

                                {/* Entregas no Prazo */}
                                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Entregas no Prazo
                                    </p>
                                    <div className="mt-3 flex items-end justify-between gap-2">
                                        <div>
                                            <p className="text-2xl font-semibold">
                                                142{' '}
                                                <span className="text-sm font-normal text-slate-400">
                                                    / 180
                                                </span>
                                            </p>
                                            <p className="mt-2 text-xs font-medium text-emerald-300">
                                                78.8%
                                            </p>
                                        </div>
                                        <svg
                                            viewBox="0 0 80 32"
                                            className="h-9 w-20 text-teal-300"
                                            fill="none"
                                        >
                                            <path
                                                d="M2 26 L18 20 L30 24 L48 12 L62 16 L78 4"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                            <path
                                                d="M2 26 L18 20 L30 24 L48 12 L62 16 L78 4 L78 32 L2 32 Z"
                                                fill="currentColor"
                                                opacity="0.15"
                                            />
                                        </svg>
                                    </div>
                                </article>

                                {/* Distribuição */}
                                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Distribuição
                                    </p>
                                    <p className="mt-3 text-2xl font-semibold">
                                        16{' '}
                                        <span className="text-base font-normal text-slate-300">
                                            Rotas Ativas
                                        </span>
                                    </p>
                                    <p className="mt-4 text-xs text-slate-500">
                                        3.420 km monitorados
                                    </p>
                                </article>

                                {/* Alertas Operacionais */}
                                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        Alertas Operacionais
                                    </p>
                                    <p className="mt-3 text-2xl font-semibold text-rose-300">
                                        3{' '}
                                        <span className="text-base font-medium">
                                            Críticos
                                        </span>
                                    </p>
                                    <div className="mt-4 flex gap-3 text-xs text-slate-400">
                                        <span>1 desvio</span>
                                        <span>2 atrasos</span>
                                    </div>
                                </article>
                            </section>

                            {/* Mapa + Status de Ocupação */}
                            <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
                                {/* Monitoramento de Rotas */}
                                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <h2 className="text-sm font-semibold sm:text-base">
                                        Monitoramento de Rotas em Tempo Real
                                        (Live GPS)
                                    </h2>

                                    <div className="relative mt-4 min-h-60 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0d171c]">
                                        {/* Grade sutil de fundo simulando mapa */}
                                        <div
                                            className="absolute inset-0 opacity-20"
                                            style={{
                                                backgroundImage:
                                                    'linear-gradient(to right, rgba(45,212,191,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.18) 1px, transparent 1px)',
                                                backgroundSize: '36px 36px',
                                            }}
                                        />

                                        {/* Rotas estilizadas em SVG */}
                                        <svg
                                            viewBox="0 0 600 240"
                                            className="absolute inset-0 h-full w-full"
                                            fill="none"
                                        >
                                            <path
                                                d="M110 155 Q190 120 265 150 T430 110 T500 65"
                                                stroke="#2dd4bf"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                            />
                                            <path
                                                d="M140 85 Q215 110 265 150 Q315 120 355 95"
                                                stroke="#fbbf24"
                                                strokeWidth="2"
                                                strokeDasharray="4 4"
                                            />
                                            <path
                                                d="M200 185 Q240 165 265 150 Q300 175 340 190"
                                                stroke="#34d399"
                                                strokeWidth="2"
                                                opacity="0.8"
                                            />
                                            {/* Pontos */}
                                            <circle cx="265" cy="150" r="6" fill="#2dd4bf" />
                                            <circle cx="265" cy="150" r="12" fill="#2dd4bf" opacity="0.2" />
                                            <circle cx="430" cy="110" r="5" fill="#fbbf24" />
                                            <circle cx="500" cy="65" r="5" fill="#34d399" />
                                            <circle cx="140" cy="85" r="4" fill="#38bdf8" />
                                            <circle cx="200" cy="185" r="4" fill="#34d399" />
                                        </svg>

                                        {/* Rótulos de cidades */}
                                        <span className="absolute top-[66%] left-[41%] text-[11px] font-medium text-slate-200">
                                            São Paulo
                                        </span>
                                        <span className="absolute top-[48%] left-[64%] text-[11px] text-slate-300">
                                            Rio de Janeiro
                                        </span>
                                        <span className="absolute top-[22%] left-[84%] text-[10px] text-slate-400">
                                            MG / ES
                                        </span>
                                        <span className="absolute top-[82%] left-[31%] text-[10px] text-slate-400">
                                            Curitiba
                                        </span>

                                        {/* Badge topo esquerdo */}
                                        <div className="absolute top-3 left-3 rounded-lg border border-white/10 bg-slate-950/80 px-3 py-1.5 text-xs backdrop-blur-md">
                                            <span className="text-slate-400">
                                                Viagens Ativas:{' '}
                                            </span>
                                            <span className="font-semibold text-teal-300">
                                                42
                                            </span>
                                        </div>

                                        {/* Controles de zoom */}
                                        <div className="absolute right-3 bottom-3 flex flex-col overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 backdrop-blur-md">
                                            <button
                                                type="button"
                                                aria-label="Aumentar zoom"
                                                className="h-7 w-7 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                                            >
                                                +
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Diminuir zoom"
                                                className="h-7 w-7 border-t border-white/10 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                                            >
                                                −
                                            </button>
                                        </div>
                                    </div>
                                </section>

                                {/* Status de Ocupação da Frota */}
                                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                    <h2 className="text-sm font-semibold sm:text-base">
                                        Status de Ocupação da Frota
                                    </h2>

                                    <div className="mt-5 space-y-4">
                                        {fleetOccupation.map((item) => (
                                            <div key={item.label}>
                                                <div className="mb-1.5 flex items-center justify-between text-xs">
                                                    <span className="text-slate-300">
                                                        {item.label}
                                                    </span>
                                                    <span className="font-semibold text-white">
                                                        {item.percent}%
                                                    </span>
                                                </div>
                                                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                                                    <div
                                                        className={`h-full rounded-full ${item.color}`}
                                                        style={{
                                                            width: `${item.percent}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Donut + legenda */}
                                    <div className="mt-6 flex items-center gap-5 border-t border-white/10 pt-5">
                                        <div
                                            className="relative h-20 w-20 shrink-0 rounded-full"
                                            style={{
                                                background:
                                                    'conic-gradient(#34d399 0% 72%, #fbbf24 72% 93%, #fb7185 93% 98%, #64748b 98% 100%)',
                                            }}
                                        >
                                            <div className="absolute inset-3 rounded-full bg-slate-900" />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="mb-2 text-xs font-semibold text-white">
                                                Status das Entregas
                                            </p>
                                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                                {deliveryStats.map((stat) => (
                                                    <div
                                                        key={stat.label}
                                                        className="flex items-center gap-2 text-[11px] text-slate-300"
                                                    >
                                                        <span
                                                            className={`h-2 w-2 shrink-0 rounded-full ${stat.color}`}
                                                        />
                                                        <span className="truncate">
                                                            {stat.label}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Tabela: Últimas Viagens em Andamento */}
                            <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                                <h2 className="mb-4 text-sm font-semibold sm:text-base">
                                    Últimas Viagens em Andamento
                                </h2>

                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[680px] text-left text-sm">
                                        <thead>
                                            <tr className="border-b border-white/10 text-xs font-medium text-slate-400">
                                                <th className="pb-3 pr-4">
                                                    ID Viagem
                                                </th>
                                                <th className="pb-3 pr-4">
                                                    Veículo
                                                </th>
                                                <th className="pb-3 pr-4">
                                                    Motorista
                                                </th>
                                                <th className="pb-3 pr-4">
                                                    Origem › Destino
                                                </th>
                                                <th className="pb-3 pr-4">
                                                    Status
                                                </th>
                                                <th className="pb-3 pr-4">
                                                    Progresso
                                                </th>
                                                <th className="pb-3 text-right">
                                                    ETA
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                                            {recentTrips.map((trip) => (
                                                <tr
                                                    key={trip.id}
                                                    className="transition hover:bg-white/[0.03]"
                                                >
                                                    <td className="py-3.5 pr-4 font-medium text-teal-200">
                                                        {trip.id}
                                                    </td>
                                                    <td className="py-3.5 pr-4 text-slate-200">
                                                        {trip.vehicle}
                                                    </td>
                                                    <td className="py-3.5 pr-4 text-slate-300">
                                                        {trip.driver}
                                                    </td>
                                                    <td className="py-3.5 pr-4 text-slate-300">
                                                        {trip.route}
                                                    </td>
                                                    <td className="py-3.5 pr-4">
                                                        <span
                                                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${trip.statusStyle}`}
                                                        >
                                                            {trip.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-3.5 pr-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
                                                                <div
                                                                    className={`h-full rounded-full ${trip.barColor}`}
                                                                    style={{
                                                                        width: `${trip.progress}%`,
                                                                    }}
                                                                />
                                                            </div>
                                                            <span className="text-xs text-slate-400">
                                                                {trip.progress}%
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="py-3.5 text-right text-slate-300">
                                                        {trip.eta}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
