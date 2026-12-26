import { ReactNode, useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../layouts/AppLayout';

type MapLayer = 'Tráfego' | 'Satélite' | 'Pedágios';

interface TripMonitoring {
    id: string;
    vehicle: string;
    plate: string;
    driver: string;
    route: string;
    nextStop: string;
    progress: number;
    barColor: string;
    speed: string;
    eta: string;
    status: 'No Prazo' | 'Lentidão' | 'Atraso 20m' | 'Desvio';
    statusTone: string;
}

const tabs = [
    'Mapa Geral (16)',
    'Otimizador de Rotas',
    'Histórico de Trajetos',
    'Cálculo de Pedágios & Custos',
];

const trips: TripMonitoring[] = [
    {
        id: 'R-0412',
        vehicle: 'Scania R450',
        plate: 'ABC-1234',
        driver: 'Roberto Silva',
        route: 'CD Guarulhos > CD Rio de Janeiro',
        nextStop: 'Posto Dutra KM 140',
        progress: 78,
        barColor: 'bg-teal-400',
        speed: '78 km/h',
        eta: '12:43',
        status: 'No Prazo',
        statusTone: 'text-emerald-300',
    },
    {
        id: 'R-0413',
        vehicle: 'Volvo FH460',
        plate: 'DEF-5678',
        driver: 'Carlos Mendes',
        route: 'CD Curitiba > CD Porto Alegre',
        nextStop: 'Joinville BR-101',
        progress: 45,
        barColor: 'bg-emerald-400',
        speed: '82 km/h',
        eta: '15:30',
        status: 'No Prazo',
        statusTone: 'text-emerald-300',
    },
    {
        id: 'R-0414',
        vehicle: 'MB Actros',
        plate: 'GHI-9012',
        driver: 'Marcos Torres',
        route: 'CD São Paulo > CD Belo Horizonte',
        nextStop: 'Perdões BR-381',
        progress: 22,
        barColor: 'bg-amber-400',
        speed: '64 km/h',
        eta: '17:15',
        status: 'Lentidão',
        statusTone: 'text-amber-300',
    },
];

const activeRoutesList = [
    {
        code: 'Rota V-1042 | SP > RJ',
        sub: 'Scania R450 | Roberto S.',
        progress: 78,
        eta: 'ETA: 12:45',
        badge: 'No Prazo',
        badgeStyle: 'border-emerald-500/25 bg-emerald-500/15 text-emerald-300',
    },
    {
        code: 'Rota V-1043 | CWB > POA',
        sub: 'Volvo FH460 | Carlos M.',
        progress: 45,
        eta: 'ETA: 15:30',
        badge: 'No Prazo',
        badgeStyle: 'border-emerald-500/25 bg-emerald-500/15 text-emerald-300',
    },
    {
        code: 'Rota V-1044 | SP > BH',
        sub: 'MB Actros | Marcos T.',
        progress: 22,
        eta: 'ETA: 17:15',
        badge: 'Atraso 20m',
        badgeStyle: 'border-amber-500/25 bg-amber-500/15 text-amber-300',
    },
    {
        code: 'Rota V-1045 | CPQ > RIB',
        sub: 'VW Const. | André F.',
        progress: 60,
        eta: 'ETA: 14:10',
        badge: 'Desvio',
        badgeStyle: 'border-rose-500/25 bg-rose-500/15 text-rose-300',
    },
];

export default function Rastreios() {
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const [activeLayer, setActiveLayer] = useState<MapLayer>('Tráfego');
    const [search, setSearch] = useState('');
    const [origin, setOrigin] = useState('CD Guarulhos - SP');
    const [destination, setDestination] = useState('CD Rio de Janeiro - RJ');

    const filteredTrips = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return trips;

        return trips.filter(
            (trip) =>
                trip.id.toLowerCase().includes(query) ||
                trip.vehicle.toLowerCase().includes(query) ||
                trip.plate.toLowerCase().includes(query) ||
                trip.driver.toLowerCase().includes(query) ||
                trip.route.toLowerCase().includes(query),
        );
    }, [search]);

    return (
        <>
            <Head title="Rastreios e GPS • Vértice" />
            <div className="flex flex-col gap-4 px-1 pt-1 xl:flex-row xl:items-end xl:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Rastreios e Monitoração de{' '}
                        <span className="text-teal-300">GPS</span>
                    </h1>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        16 Rotas ativas em monitoramento • 34 Veículos em
                        trânsito • 184 Pontos de entrega • 2 Alertas
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 backdrop-blur-xl sm:w-52">
                        <span className="text-xs text-slate-400">⌕</span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar rota ou veículo..."
                            className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:text-sm"
                        />
                    </div>

                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10 sm:text-sm"
                    >
                        ✦ Otimizar Rotas (IA)
                    </button>

                    <button
                        type="button"
                        className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                    >
                        + Nova Rota
                    </button>

                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10 sm:text-sm"
                    >
                        Filtros de Tráfego / Satélite
                    </button>
                </div>
            </div>
            <div className="flex gap-5 overflow-x-auto border-b border-white/10 px-1">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`relative shrink-0 pb-3 text-xs font-medium transition sm:text-sm ${isActive
                                    ? 'text-teal-300'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {tab}
                            {isActive && (
                                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-teal-300" />
                            )}
                        </button>
                    );
                })}
            </div>
            <section
                aria-label="Indicadores de rastreio"
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Rotas em Andamento
                    </p>
                    <p className="mt-3 text-2xl font-semibold">16 Ativas</p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        14 no prazo • 2 com atraso
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Distância Total Monitorada
                    </p>
                    <p className="mt-3 text-2xl font-semibold">4.820 km</p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Em trânsito hoje
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Otimização de Quilometragem
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-emerald-300">
                        -14.2%
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        KM reduzidos via rotas inteligentes
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Alertas de Trajeto
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-rose-300">
                        2 Desvios de Rota
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        1 parada não autorizada, 1 lentidão
                    </p>
                </article>
            </section>
            <div className="grid gap-4 xl:grid-cols-[1.8fr_1fr]">
                <div className="flex min-w-0 flex-col gap-4">
                    <section className="relative min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d171c] shadow-xl">
                        <div
                            className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage:
                                    'linear-gradient(to right, rgba(45,212,191,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.18) 1px, transparent 1px)',
                                backgroundSize: '36px 36px',
                            }}
                        />
                        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-4">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-slate-950/80 text-sm text-slate-200 backdrop-blur-md transition hover:bg-white/10"
                                    aria-label="Aumentar zoom"
                                >
                                    +
                                </button>
                                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/80 px-3 py-1.5 backdrop-blur-md">
                                    <span className="text-xs text-slate-400">
                                        ⌕
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Pesquisar endereço"
                                        className="w-36 bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:w-48"
                                    />
                                </div>
                            </div>

                            <div className="flex overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 text-xs backdrop-blur-md">
                                {(['Tráfego', 'Satélite', 'Pedágios'] as MapLayer[]).map(
                                    (layer) => (
                                        <button
                                            key={layer}
                                            type="button"
                                            onClick={() => setActiveLayer(layer)}
                                            className={`px-3 py-1.5 font-medium transition ${activeLayer === layer
                                                    ? 'bg-teal-400/20 text-teal-200'
                                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                                }`}
                                        >
                                            {layer}
                                        </button>
                                    ),
                                )}
                            </div>
                        </div>
                        <svg
                            viewBox="0 0 700 320"
                            className="absolute inset-0 h-full w-full"
                            fill="none"
                        >
                            <path
                                d="M160 110 Q250 155 340 215 T500 175 T580 115"
                                stroke="#2dd4bf"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            <path
                                d="M135 200 Q240 230 340 215 Q420 140 470 95"
                                stroke="#fbbf24"
                                strokeWidth="2.5"
                                strokeDasharray="5 5"
                            />
                            <path
                                d="M265 270 Q305 245 340 215"
                                stroke="#38bdf8"
                                strokeWidth="2.5"
                            />
                            <circle cx="340" cy="215" r="7" fill="#2dd4bf" />
                            <circle
                                cx="340"
                                cy="215"
                                r="14"
                                fill="#2dd4bf"
                                opacity="0.2"
                            />
                            <circle cx="285" cy="145" r="6" fill="#fb7185" />
                            <circle cx="445" cy="155" r="6" fill="#34d399" />
                            <circle cx="500" cy="175" r="5" fill="#fbbf24" />
                            <circle cx="265" cy="270" r="5" fill="#38bdf8" />
                        </svg>

                        <div className="absolute top-[34%] left-[37%] rounded-md border border-white/10 bg-slate-950/85 px-2 py-1 text-[10px] backdrop-blur-md">
                            <p className="font-semibold text-teal-300">V-1042</p>
                            <p className="text-slate-400">Roberto S.</p>
                        </div>
                        <div className="absolute top-[46%] left-[47%] rounded-md border border-white/10 bg-slate-950/85 px-2 py-1 text-[10px] backdrop-blur-md">
                            <p className="font-semibold text-emerald-300">
                                V-1043
                            </p>
                            <p className="text-slate-400">Carlos M.</p>
                        </div>
                        <div className="absolute top-[51%] left-[25%] rounded-md border border-white/10 bg-slate-950/85 px-2 py-1 text-[10px] backdrop-blur-md">
                            <p className="font-semibold text-amber-300">
                                V-1044
                            </p>
                            <p className="text-slate-400">Marcos T.</p>
                        </div>

                        <span className="absolute top-[25%] left-[60%] text-[11px] text-slate-300">
                            CD Belo Horizonte
                        </span>
                        <span className="absolute top-[69%] left-[44%] text-[11px] font-medium text-white">
                            São Paulo
                        </span>
                        <span className="absolute top-[60%] left-[65%] text-[11px] text-slate-300">
                            CD Rio de Janeiro
                        </span>
                        <span className="absolute top-[84%] left-[35%] text-[10px] text-slate-400">
                            CD Curitiba
                        </span>

                        <div className="absolute bottom-4 left-4 z-10 w-44 rounded-xl border border-teal-400/25 bg-slate-950/85 p-3 text-[11px] shadow-lg backdrop-blur-md">
                            <p className="font-semibold text-white">
                                Foco: Viagem V-1042
                            </p>
                            <ul className="mt-1.5 space-y-0.5 text-slate-300">
                                <li>• Scania R450</li>
                                <li>• Vel: 78 km/h</li>
                                <li>• Rota SP–RJ</li>
                                <li>• ETA: 12:45</li>
                                <li className="text-emerald-300">
                                    • Sem Desvios
                                </li>
                            </ul>
                        </div>

                        <div className="absolute right-4 bottom-4 z-10 rounded-lg border border-white/10 bg-slate-950/80 px-3 py-1.5 text-[11px] font-medium text-teal-200 backdrop-blur-md">
                            ↗ Viagens em Trânsito
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="mb-4 text-sm font-semibold sm:text-base">
                            Quadro de Monitoramento de Viagens
                        </h2>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[700px] text-left text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 font-medium text-slate-400">
                                        <th className="pb-3 pr-3">ID Rota</th>
                                        <th className="pb-3 pr-3">Veículo</th>
                                        <th className="pb-3 pr-3">Motorista</th>
                                        <th className="pb-3 pr-3">
                                            Origem › Destino
                                        </th>
                                        <th className="pb-3 pr-3">
                                            Próxima Parada
                                        </th>
                                        <th className="pb-3 pr-3">Progresso</th>
                                        <th className="pb-3 pr-3">
                                            Velocidade
                                        </th>
                                        <th className="pb-3 text-right">
                                            ETA / Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {filteredTrips.map((trip) => (
                                        <tr
                                            key={trip.id}
                                            className="transition hover:bg-white/[0.03]"
                                        >
                                            <td className="py-3 pr-3 font-semibold text-teal-200">
                                                {trip.id}
                                            </td>
                                            <td className="py-3 pr-3 text-slate-200">
                                                {trip.vehicle} ({trip.plate})
                                            </td>
                                            <td className="py-3 pr-3 text-slate-300">
                                                {trip.driver}
                                            </td>
                                            <td className="py-3 pr-3 text-slate-300">
                                                {trip.route}
                                            </td>
                                            <td className="py-3 pr-3 text-slate-300">
                                                {trip.nextStop}
                                            </td>
                                            <td className="py-3 pr-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                                                        <div
                                                            className={`h-full rounded-full ${trip.barColor}`}
                                                            style={{
                                                                width: `${trip.progress}%`,
                                                            }}
                                                        />
                                                    </div>
                                                    <span className="text-slate-400">
                                                        {trip.progress}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-3 text-slate-300">
                                                {trip.speed}
                                            </td>
                                            <td className="py-3 text-right">
                                                <span className="text-slate-200">
                                                    {trip.eta}
                                                </span>
                                                <span className="mx-1 text-slate-600">
                                                    •
                                                </span>
                                                <span
                                                    className={`font-medium ${trip.statusTone}`}
                                                >
                                                    {trip.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
                <div className="flex flex-col gap-4">
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Painel de Roteirização Rápida
                        </h2>

                        <div className="mt-4 space-y-3">
                            <div>
                                <label className="mb-1 block text-[11px] text-slate-400">
                                    Origem
                                </label>
                                <input
                                    type="text"
                                    value={origin}
                                    onChange={(e) => setOrigin(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-teal-400/50 focus:outline-none sm:text-sm"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-[11px] text-slate-400">
                                    Destino
                                </label>
                                <input
                                    type="text"
                                    value={destination}
                                    onChange={(e) =>
                                        setDestination(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-teal-400/50 focus:outline-none sm:text-sm"
                                />
                            </div>

                            <button
                                type="button"
                                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300 transition hover:bg-white/10"
                            >
                                <span>Paradas intermediárias</span>
                                <span className="font-medium text-teal-300">
                                    + Adicionar Ponto
                                </span>
                            </button>

                            <button
                                type="button"
                                className="w-full rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                            >
                                Calcular Rota Inteligente
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 text-[11px] text-slate-300">
                            <p>
                                Distância:{' '}
                                <span className="font-semibold text-white">
                                    428 km
                                </span>
                            </p>
                            <p>
                                Tempo:{' '}
                                <span className="font-semibold text-white">
                                    5h 32min
                                </span>
                            </p>
                            <p>
                                Pedágios:{' '}
                                <span className="font-semibold text-white">
                                    R$ 84,20
                                </span>
                            </p>
                            <p>
                                Consumo:{' '}
                                <span className="font-semibold text-white">
                                    148L
                                </span>
                            </p>
                        </div>
                    </section>
                    <section className="flex-1 rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Lista de Rotas Ativas &amp; Status
                        </h2>

                        <div className="mt-4 space-y-3">
                            {activeRoutesList.map((route) => (
                                <div
                                    key={route.code}
                                    className="rounded-xl border border-white/5 bg-white/[0.03] p-3 transition hover:border-teal-400/20"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-white">
                                                {route.code}
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                {route.sub}
                                            </p>
                                        </div>
                                        <span
                                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${route.badgeStyle}`}
                                        >
                                            {route.badge}
                                        </span>
                                    </div>
                                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
                                        <div className="flex items-center gap-2">
                                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                                                <div
                                                    className="h-full rounded-full bg-teal-400"
                                                    style={{
                                                        width: `${route.progress}%`,
                                                    }}
                                                />
                                            </div>
                                            <span>{route.progress}%</span>
                                        </div>
                                        <span>{route.eta}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

Rastreios.layout = (page: ReactNode) => <AppLayout>{page}</AppLayout>;
