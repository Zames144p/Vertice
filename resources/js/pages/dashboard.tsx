import { ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../layouts/AppLayout';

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
            <div className="px-1 pt-1">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Dashboard Operacional •{' '}
                    <span className="text-teal-300">Vértice</span>
                </h1>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    26 de dezembro, 2026
                </p>
            </div>
            <section
                aria-label="Indicadores operacionais"
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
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

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Alertas Operacionais
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-rose-300">
                        3 <span className="text-base font-medium">Críticos</span>
                    </p>
                    <div className="mt-4 flex gap-3 text-xs text-slate-400">
                        <span>1 desvio</span>
                        <span>2 atrasos</span>
                    </div>
                </article>
            </section>
            <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <h2 className="text-sm font-semibold sm:text-base">
                        Monitoramento de Rotas em Tempo Real (Live GPS)
                    </h2>

                    <div className="relative mt-4 min-h-60 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0d171c]">
                        <div
                            className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage:
                                    'linear-gradient(to right, rgba(45,212,191,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.18) 1px, transparent 1px)',
                                backgroundSize: '36px 36px',
                            }}
                        />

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
                            <circle cx="265" cy="150" r="6" fill="#2dd4bf" />
                            <circle cx="265" cy="150" r="12" fill="#2dd4bf" opacity="0.2" />
                            <circle cx="430" cy="110" r="5" fill="#fbbf24" />
                            <circle cx="500" cy="65" r="5" fill="#34d399" />
                            <circle cx="140" cy="85" r="4" fill="#38bdf8" />
                            <circle cx="200" cy="185" r="4" fill="#34d399" />
                        </svg>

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

                        <div className="absolute top-3 left-3 rounded-lg border border-white/10 bg-slate-950/80 px-3 py-1.5 text-xs backdrop-blur-md">
                            <span className="text-slate-400">Viagens Ativas: </span>
                            <span className="font-semibold text-teal-300">42</span>
                        </div>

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

                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <h2 className="text-sm font-semibold sm:text-base">
                        Status de Ocupação da Frota
                    </h2>
                    <div className="mt-5 space-y-4">
                        {fleetOccupation.map((item) => (
                            <div key={item.label}>
                                <div className="mb-1.5 flex items-center justify-between text-xs">
                                    <span className="text-slate-300">{item.label}</span>
                                    <span className="font-semibold text-white">
                                        {item.percent}%
                                    </span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: `${item.percent}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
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
                                        <span className="truncate">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                <h2 className="mb-4 text-sm font-semibold sm:text-base">
                    Últimas Viagens em Andamento
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-sm">
                        <thead>
                            <tr className="border-b border-white/10 text-xs font-medium text-slate-400">
                                <th className="pb-3 pr-4">ID Viagem</th>
                                <th className="pb-3 pr-4">Veículo</th>
                                <th className="pb-3 pr-4">Motorista</th>
                                <th className="pb-3 pr-4">Origem › Destino</th>
                                <th className="pb-3 pr-4">Status</th>
                                <th className="pb-3 pr-4">Progresso</th>
                                <th className="pb-3 text-right">ETA</th>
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
                                                    style={{ width: `${trip.progress}%` }}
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
        </>
    );
}

Dashboard.layout = (page: ReactNode) => <AppLayout>{page}</AppLayout>;
