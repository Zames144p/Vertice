import { ReactNode, useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../layouts/AppLayout';

type VehicleStatus = 'Em Trânsito' | 'Disponível' | 'Em Manutenção' | 'Inativo';

interface Vehicle {
    plate: string;
    model: string;
    year: string;
    type: string;
    config?: string;
    status: VehicleStatus;
    driver: string;
    driverSub?: string;
    capacity: string;
    loadInfo: string;
    location: string;
    route?: string;
    nextRevision: string;
    isOverdue?: boolean;
}

const vehicles: Vehicle[] = [
    {
        plate: 'ABC-1234',
        model: 'Scania R450',
        year: '2022',
        type: 'Cavalo Mecânico',
        config: '6x2',
        status: 'Em Trânsito',
        driver: 'Roberto Silva',
        capacity: '45T',
        loadInfo: '82% de carga',
        location: 'BR-116 KM 240',
        route: 'CD GRU > CD RJ',
        nextRevision: '15/12/2026',
    },
    {
        plate: 'DEF-5678',
        model: 'Volvo FH 460',
        year: '2021',
        type: 'Cavalo Mecânico',
        config: '6x2',
        status: 'Em Trânsito',
        driver: 'Carlos Mendes',
        capacity: '45T',
        loadInfo: '94% de carga',
        location: 'BR-376 KM 110',
        route: 'CD CWB > CD POA',
        nextRevision: '22/12/2026',
    },
    {
        plate: 'GHI-9012',
        model: 'MB Actros 2548',
        year: '2023',
        type: 'Cavalo Mecânico',
        config: '6x2',
        status: 'Disponível',
        driver: '—',
        driverSub: 'Pátio GRU',
        capacity: '45T',
        loadInfo: '0% livre',
        location: 'CD Guarulhos - Pátio B',
        nextRevision: '10/01/2027',
    },
    {
        plate: 'JKL-3456',
        model: 'MB Accelo 1016',
        year: '2020',
        type: 'Truck Baú',
        config: '4x2',
        status: 'Em Trânsito',
        driver: 'Marcos Torres',
        capacity: '12T',
        loadInfo: '85% de carga',
        location: 'Rod. Anchieta KM 18',
        route: 'CD Osasco > SP',
        nextRevision: '18/12/2026',
    },
    {
        plate: 'MNO-7890',
        model: 'Scania G420',
        year: '2019',
        type: 'Cavalo Mecânico',
        status: 'Em Manutenção',
        driver: '—',
        driverSub: 'Oficina',
        capacity: '45T',
        loadInfo: '0%',
        location: 'Oficina CD São Paulo',
        route: 'Suspensão',
        nextRevision: 'ATRASADA',
        isOverdue: true,
    },
    {
        plate: 'PQR-1122',
        model: 'VW Constellation',
        year: '24.280',
        type: 'Truck Sider',
        status: 'Em Trânsito',
        driver: 'André Ferreira',
        capacity: '23T',
        loadInfo: '75% de carga',
        location: 'BR-090 KM 82',
        route: 'Campinas > Rib. Preto',
        nextRevision: '05/01/2027',
    },
    {
        plate: 'STU-3344',
        model: 'Volvo VM 270',
        year: '2021',
        type: 'VUC Baú',
        status: 'Disponível',
        driver: '—',
        driverSub: 'Pátio Campinas',
        capacity: '8T',
        loadInfo: '0%',
        location: 'CD Campinas - Pátio A',
        nextRevision: '28/12/2026',
    },
];

const statusTabs: { label: string; value: 'Todos' | VehicleStatus; count: number }[] = [
    { label: 'Todos', value: 'Todos', count: 50 },
    { label: 'Em Trânsito', value: 'Em Trânsito', count: 34 },
    { label: 'Disponíveis', value: 'Disponível', count: 12 },
    { label: 'Manutenção', value: 'Em Manutenção', count: 4 },
    { label: 'Inativos', value: 'Inativo', count: 0 },
];

const categories = [
    { label: 'Cavalos Mecânicos', value: '28 (56%)', percent: 56, color: 'bg-teal-300' },
    { label: 'Carretas Sider', value: '12 (24%)', percent: 24, color: 'bg-teal-400' },
    { label: 'Truck Baú', value: '6 (12%)', percent: 12, color: 'bg-cyan-400' },
    { label: 'VUC / Urbanos', value: '4 (8%)', percent: 8, color: 'bg-emerald-400' },
];

const maintenanceAlerts = [
    {
        icon: '⚠',
        title: 'Placa MNO-7890',
        description: 'Manutenção corretiva em andamento (Suspensão)',
        tone: 'text-rose-300',
    },
    {
        icon: '🔧',
        title: 'Placa XYZ-9988',
        description: 'Revisão preventiva em 2 dias (Troca de óleo)',
        tone: 'text-amber-300',
    },
    {
        icon: '📋',
        title: 'IPVA / CRLV',
        description: '2 veículos com documentação pendente neste mês',
        tone: 'text-teal-300',
    },
];

const statusBadgeStyles: Record<VehicleStatus, string> = {
    'Em Trânsito': 'border-emerald-500/25 bg-emerald-500/15 text-emerald-300',
    Disponível: 'border-cyan-500/25 bg-cyan-500/15 text-cyan-300',
    'Em Manutenção': 'border-rose-500/25 bg-rose-500/15 text-rose-300',
    Inativo: 'border-slate-500/25 bg-slate-500/15 text-slate-300',
};

export default function Frotas() {
    const [activeTab, setActiveTab] = useState<'Todos' | VehicleStatus>('Todos');
    const [search, setSearch] = useState('');

    const filteredVehicles = useMemo(() => {
        const query = search.trim().toLowerCase();

        return vehicles.filter((v) => {
            const matchesTab = activeTab === 'Todos' || v.status === activeTab;
            const matchesSearch =
                !query ||
                v.plate.toLowerCase().includes(query) ||
                v.model.toLowerCase().includes(query) ||
                v.type.toLowerCase().includes(query) ||
                v.driver.toLowerCase().includes(query);

            return matchesTab && matchesSearch;
        });
    }, [activeTab, search]);

    return (
        <>
            <Head title="Frotas e Veículos • Vértice" />
            <div className="flex flex-col gap-4 px-1 pt-1 xl:flex-row xl:items-end xl:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Gestão de Frota e{' '}
                        <span className="text-teal-300">Veículos</span>
                    </h1>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        Total: 50 Veículos Cadastrados • 34 Em Trânsito • 12
                        Disponível
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 backdrop-blur-xl sm:w-52">
                        <span className="text-xs text-slate-400">⌕</span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar veículo..."
                            className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:text-sm"
                        />
                    </div>

                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10 sm:text-sm"
                    >
                        Filtrar por tipo/status
                    </button>

                    <button
                        type="button"
                        className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                    >
                        + Cadastrar Veículo
                    </button>

                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10 sm:text-sm"
                    >
                        Exportar Frota (CSV/PDF)
                    </button>
                </div>
            </div>
            <div className="flex gap-5 overflow-x-auto border-b border-white/10 px-1">
                {statusTabs.map((tab) => {
                    const isActive = activeTab === tab.value;

                    return (
                        <button
                            key={tab.value}
                            type="button"
                            onClick={() => setActiveTab(tab.value)}
                            className={`relative shrink-0 pb-3 text-xs font-medium transition sm:text-sm ${
                                isActive
                                    ? 'text-teal-300'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            {tab.label} ({tab.count})
                            {isActive && (
                                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-teal-300" />
                            )}
                        </button>
                    );
                })}
            </div>
            <section
                aria-label="Indicadores de frota"
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Frota Total
                    </p>
                    <p className="mt-3 text-2xl font-semibold">50 Veículos</p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        34 Cavalos Mecânicos • 16 Carretas/Semirreboques
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Taxa de Disponibilidade
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-emerald-300">
                        92.0%
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Meta: &gt;90% • +1,4% este mês
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Consumo Médio da Frota
                    </p>
                    <p className="mt-3 text-2xl font-semibold">2.85 km/L</p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Diesel - Frota Pesada
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Manutenções
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-amber-300">
                        4 em Oficina
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        2 preventivas • 2 corretivas
                    </p>
                </article>
            </section>
            <div className="grid gap-4 xl:grid-cols-[1.85fr_1fr]">
                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <h2 className="mb-4 text-sm font-semibold sm:text-base">
                        Lista de Veículos Cadastrados
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] text-left text-xs">
                            <thead>
                                <tr className="border-b border-white/10 font-medium text-slate-400">
                                    <th className="pb-3 pr-3">Placa</th>
                                    <th className="pb-3 pr-3">
                                        Veículo / Modelo
                                    </th>
                                    <th className="pb-3 pr-3">Tipo</th>
                                    <th className="pb-3 pr-3">Status</th>
                                    <th className="pb-3 pr-3">Motorista</th>
                                    <th className="pb-3 pr-3">
                                        Carga / Capacidade
                                    </th>
                                    <th className="pb-3 pr-3">
                                        Última Localização / Rota
                                    </th>
                                    <th className="pb-3 pr-3">
                                        Próxima Revisão
                                    </th>
                                    <th className="pb-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredVehicles.map((vehicle) => (
                                    <tr
                                        key={vehicle.plate}
                                        className="transition hover:bg-white/[0.03]"
                                    >
                                        <td className="py-3 pr-3 font-semibold text-teal-200">
                                            {vehicle.plate}
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="font-medium text-slate-100">
                                                {vehicle.model}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                ({vehicle.year})
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="text-slate-200">
                                                {vehicle.type}
                                            </p>
                                            {vehicle.config && (
                                                <p className="text-[11px] text-slate-500">
                                                    {vehicle.config}
                                                </p>
                                            )}
                                        </td>
                                        <td className="py-3 pr-3">
                                            <span
                                                className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeStyles[vehicle.status]}`}
                                            >
                                                {vehicle.status}
                                            </span>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="text-slate-200">
                                                {vehicle.driver}
                                            </p>
                                            {vehicle.driverSub && (
                                                <p className="text-[11px] text-slate-500">
                                                    {vehicle.driverSub}
                                                </p>
                                            )}
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="font-medium text-slate-200">
                                                {vehicle.capacity}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                ({vehicle.loadInfo})
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="text-slate-200">
                                                {vehicle.location}
                                            </p>
                                            {vehicle.route && (
                                                <p className="text-[11px] text-slate-500">
                                                    {vehicle.route}
                                                </p>
                                            )}
                                        </td>
                                        <td
                                            className={`py-3 pr-3 font-medium ${
                                                vehicle.isOverdue
                                                    ? 'text-rose-400'
                                                    : 'text-slate-300'
                                            }`}
                                        >
                                            {vehicle.nextRevision}
                                        </td>
                                        <td className="py-3 text-right">
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
                                            >
                                                ⚙ Detalhes
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {filteredVehicles.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={9}
                                            className="py-8 text-center text-sm text-slate-400"
                                        >
                                            Nenhum veículo encontrado para este
                                            filtro.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
                        <span>
                            Exibindo 1–{filteredVehicles.length} de 50 veículos
                        </span>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 transition hover:bg-white/10"
                            >
                                Anterior
                            </button>
                            {[1, 2, 3, 4, 5].map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    className={`h-7 w-7 rounded-lg border text-xs transition ${
                                        page === 1
                                            ? 'border-teal-400/40 bg-teal-400/20 font-semibold text-teal-200'
                                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                type="button"
                                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 transition hover:bg-white/10"
                            >
                                Próximo
                            </button>
                        </div>
                    </div>
                </section>
                <div className="flex flex-col gap-4">
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Distribuição por Categoria
                        </h2>

                        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div
                                className="relative h-24 w-24 shrink-0 rounded-full"
                                style={{
                                    background:
                                        'conic-gradient(#5eead4 0% 56%, #2dd4bf 56% 80%, #22d3ee 80% 92%, #34d399 92% 100%)',
                                }}
                            >
                                <div className="absolute inset-4 rounded-full bg-slate-900" />
                            </div>

                            <div className="min-w-0 flex-1 space-y-3">
                                {categories.map((cat) => (
                                    <div key={cat.label}>
                                        <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                                            <span className="truncate text-slate-300">
                                                {cat.label}
                                            </span>
                                            <span className="shrink-0 font-medium text-white">
                                                {cat.value}
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                            <div
                                                className={`h-full rounded-full ${cat.color}`}
                                                style={{
                                                    width: `${cat.percent}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Alertas &amp; Manutenção Preventiva
                        </h2>

                        <div className="mt-4 space-y-3.5">
                            {maintenanceAlerts.map((alert) => (
                                <div
                                    key={alert.title}
                                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`mt-0.5 text-sm ${alert.tone}`}
                                    >
                                        {alert.icon}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-white">
                                            {alert.title}
                                        </p>
                                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                                            {alert.description}
                                        </p>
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

Frotas.layout = (page: ReactNode) => <AppLayout>{page}</AppLayout>;
