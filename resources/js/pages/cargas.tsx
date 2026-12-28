import { ReactNode, useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../layouts/AppLayout';

type OrderStatus =
    | 'Em Trânsito'
    | 'Separando'
    | 'Aguardando Coleta'
    | 'Entregue'
    | 'Atrasado';

interface Order {
    id: string;
    nfe: string;
    client: string;
    origin: string;
    destination: string;
    cargo: string;
    weight: string;
    value: string;
    vehicle: string;
    eta: string;
    status: OrderStatus;
}

const orders: Order[] = [
    {
        id: 'PED-8421',
        nfe: 'NF-e 004.892',
        client: 'Distribuidora Horizonte',
        origin: 'CD Guarulhos - SP',
        destination: 'Rio de Janeiro - RJ',
        cargo: 'Eletrônicos',
        weight: '4,2T',
        value: 'R$ 184.500',
        vehicle: 'Scania R450 (ABC-1234)',
        eta: 'Hoje, 12:45',
        status: 'Em Trânsito',
    },
    {
        id: 'PED-8422',
        nfe: 'NF-e 004.895',
        client: 'Supermercados Serra Azul',
        origin: 'CD Curitiba - PR',
        destination: 'Porto Alegre - RS',
        cargo: 'Alimentos Secos',
        weight: '11,8T',
        value: 'R$ 92.300',
        vehicle: 'Volvo FH460 (DEF-5678)',
        eta: 'Hoje, 15:30',
        status: 'Em Trânsito',
    },
    {
        id: 'PED-8423',
        nfe: 'NF-e 004.901',
        client: 'Construtora Alvorada',
        origin: 'CD Osasco - SP',
        destination: 'São Paulo - SP',
        cargo: 'Material Elétrico',
        weight: '2,4T',
        value: 'R$ 48.900',
        vehicle: 'MB Accelo (JKL-3456)',
        eta: 'Hoje, 11:15',
        status: 'Atrasado',
    },
    {
        id: 'PED-8424',
        nfe: 'NF-e 004.908',
        client: 'Farmácia Central',
        origin: 'CD Campinas - SP',
        destination: 'Ribeirão Preto - SP',
        cargo: 'Insumos Hospitalares',
        weight: '1,6T',
        value: 'R$ 136.200',
        vehicle: 'A definir',
        eta: '27/12, 09:00',
        status: 'Separando',
    },
    {
        id: 'PED-8425',
        nfe: 'NF-e 004.912',
        client: 'TechBrasil Varejo',
        origin: 'CD Guarulhos - SP',
        destination: 'Belo Horizonte - MG',
        cargo: 'Periféricos',
        weight: '3,1T',
        value: 'R$ 215.000',
        vehicle: 'VW Constellation (PQR-1122)',
        eta: '27/12, 14:00',
        status: 'Aguardando Coleta',
    },
    {
        id: 'PED-8419',
        nfe: 'NF-e 004.880',
        client: 'AutoPeças Nacional',
        origin: 'CD Campinas - SP',
        destination: 'Sorocaba - SP',
        cargo: 'Autopeças',
        weight: '5,0T',
        value: 'R$ 74.800',
        vehicle: 'Volvo VM 270 (STU-3344)',
        eta: 'Entregue 09:40',
        status: 'Entregue',
    },
];

const statusTabs: { label: string; value: 'Todos' | OrderStatus; count: number }[] = [
    { label: 'Todos', value: 'Todos', count: 184 },
    { label: 'Em Trânsito', value: 'Em Trânsito', count: 64 },
    { label: 'Separando', value: 'Separando', count: 28 },
    { label: 'Aguardando Coleta', value: 'Aguardando Coleta', count: 19 },
    { label: 'Entregues', value: 'Entregue', count: 68 },
    { label: 'Atrasados', value: 'Atrasado', count: 5 },
];

const statusBadgeStyles: Record<OrderStatus, string> = {
    'Em Trânsito': 'border-emerald-500/25 bg-emerald-500/15 text-emerald-300',
    Separando: 'border-cyan-500/25 bg-cyan-500/15 text-cyan-300',
    'Aguardando Coleta': 'border-amber-500/25 bg-amber-500/15 text-amber-300',
    Entregue: 'border-teal-500/25 bg-teal-500/15 text-teal-200',
    Atrasado: 'border-rose-500/25 bg-rose-500/15 text-rose-300',
};

const statusBreakdown = [
    { label: 'Entregues', value: '68 (37%)', percent: 37, color: 'bg-teal-300' },
    { label: 'Em Trânsito', value: '64 (35%)', percent: 35, color: 'bg-emerald-400' },
    { label: 'Separando', value: '28 (15%)', percent: 15, color: 'bg-cyan-400' },
    { label: 'Aguardando Coleta', value: '19 (10%)', percent: 10, color: 'bg-amber-400' },
    { label: 'Atrasados', value: '5 (3%)', percent: 3, color: 'bg-rose-400' },
];

const expeditionAlerts = [
    {
        icon: '⚠',
        title: 'PED-8423 — Atraso crítico',
        description: 'Congestionamento na Rod. Anchieta. Nova previsão: 11:15.',
        tone: 'text-rose-300',
    },
    {
        icon: '📦',
        title: 'NF-e pendente de emissão',
        description: '3 pedidos em separação aguardam liberação fiscal.',
        tone: 'text-amber-300',
    },
    {
        icon: '🕒',
        title: 'Coleta agendada',
        description: 'Janela de embarque do PED-8425 fecha às 19:00.',
        tone: 'text-teal-300',
    },
];

export default function Cargas() {
    const [activeTab, setActiveTab] = useState<'Todos' | OrderStatus>('Todos');
    const [search, setSearch] = useState('');

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLowerCase();

        return orders.filter((order) => {
            const matchesTab = activeTab === 'Todos' || order.status === activeTab;
            const matchesSearch =
                !query ||
                order.id.toLowerCase().includes(query) ||
                order.nfe.toLowerCase().includes(query) ||
                order.client.toLowerCase().includes(query) ||
                order.cargo.toLowerCase().includes(query) ||
                order.destination.toLowerCase().includes(query);

            return matchesTab && matchesSearch;
        });
    }, [activeTab, search]);

    return (
        <>
            <Head title="Cargas e Pedidos • Vértice" />

            {/* Cabeçalho + Ações */}
            <div className="flex flex-col gap-4 px-1 pt-1 xl:flex-row xl:items-end xl:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Cargas e <span className="text-teal-300">Pedidos</span>
                    </h1>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        184 Pedidos ativos • 64 Em trânsito • 5 Com atraso
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 backdrop-blur-xl sm:w-56">
                        <span className="text-xs text-slate-400">⌕</span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar pedido, NF-e ou cliente..."
                            className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:text-sm"
                        />
                    </div>

                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10 sm:text-sm"
                    >
                        Exportar (CSV/PDF)
                    </button>

                    <button
                        type="button"
                        className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                    >
                        + Novo Pedido
                    </button>
                </div>
            </div>

            {/* Abas de Status */}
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

            {/* 4 KPIs */}
            <section
                aria-label="Indicadores de cargas e pedidos"
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Total de Pedidos
                    </p>
                    <p className="mt-3 text-2xl font-semibold">184 Pedidos</p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        +14 novos nas últimas 24h
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Volume em Trânsito
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-teal-300">
                        142,8 Ton
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Distribuídas em 64 pedidos
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Valor Total de Carga
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-emerald-300">
                        R$ 2,48 Mi
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Cargas seguradas e rastreadas
                    </p>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Pedidos em Atraso
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-rose-300">
                        5 Críticos
                    </p>
                    <p className="mt-2.5 text-xs text-slate-500">
                        Prioridade de acompanhamento
                    </p>
                </article>
            </section>

            {/* Tabela + Coluna Lateral */}
            <div className="grid gap-4 xl:grid-cols-[1.85fr_1fr]">
                {/* Lista de Cargas e Pedidos */}
                <section className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                    <h2 className="mb-4 text-sm font-semibold sm:text-base">
                        Lista de Cargas e Pedidos
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] text-left text-xs">
                            <thead>
                                <tr className="border-b border-white/10 font-medium text-slate-400">
                                    <th className="pb-3 pr-3">Pedido / NF-e</th>
                                    <th className="pb-3 pr-3">Cliente</th>
                                    <th className="pb-3 pr-3">
                                        Origem › Destino
                                    </th>
                                    <th className="pb-3 pr-3">Carga / Peso</th>
                                    <th className="pb-3 pr-3">Valor</th>
                                    <th className="pb-3 pr-3">Status</th>
                                    <th className="pb-3 pr-3">Previsão</th>
                                    <th className="pb-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredOrders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="transition hover:bg-white/[0.03]"
                                    >
                                        <td className="py-3 pr-3">
                                            <p className="font-semibold text-teal-200">
                                                {order.id}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                {order.nfe}
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="font-medium text-slate-100">
                                                {order.client}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                {order.vehicle}
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="text-slate-200">
                                                {order.origin}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                › {order.destination}
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3">
                                            <p className="text-slate-200">
                                                {order.cargo}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                {order.weight}
                                            </p>
                                        </td>
                                        <td className="py-3 pr-3 font-medium text-slate-200">
                                            {order.value}
                                        </td>
                                        <td className="py-3 pr-3">
                                            <span
                                                className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeStyles[order.status]}`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                        <td
                                            className={`py-3 pr-3 font-medium ${
                                                order.status === 'Atrasado'
                                                    ? 'text-rose-400'
                                                    : 'text-slate-300'
                                            }`}
                                        >
                                            {order.eta}
                                        </td>
                                        <td className="py-3 text-right">
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
                                            >
                                                Detalhes
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {filteredOrders.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={8}
                                            className="py-8 text-center text-sm text-slate-400"
                                        >
                                            Nenhum pedido encontrado para este
                                            filtro.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginação */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
                        <span>
                            Exibindo 1–{filteredOrders.length} de 184 pedidos
                        </span>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 transition hover:bg-white/10"
                            >
                                Anterior
                            </button>
                            {[1, 2, 3, 4].map((page) => (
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

                {/* Coluna Direita */}
                <div className="flex flex-col gap-4">
                    {/* Distribuição por Status */}
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Distribuição por Status
                        </h2>

                        <div className="mt-5 space-y-3.5">
                            {statusBreakdown.map((item) => (
                                <div key={item.label}>
                                    <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                                        <span className="truncate text-slate-300">
                                            {item.label}
                                        </span>
                                        <span className="shrink-0 font-medium text-white">
                                            {item.value}
                                        </span>
                                    </div>
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                        <div
                                            className={`h-full rounded-full ${item.color}`}
                                            style={{ width: `${item.percent}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Alertas de Expedição */}
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h2 className="text-sm font-semibold sm:text-base">
                            Alertas de Expedição
                        </h2>

                        <div className="mt-4 space-y-3.5">
                            {expeditionAlerts.map((alert) => (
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

Cargas.layout = (page: ReactNode) => <AppLayout>{page}</AppLayout>;
