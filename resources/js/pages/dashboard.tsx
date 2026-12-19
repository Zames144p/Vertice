import { Head } from '@inertiajs/react';

const metrics = [
    {
        label: 'Usuários ativos',
        value: '1.248',
        change: '+12,8%',
        tone: 'text-emerald-300',
    },
    {
        label: 'Receita total',
        value: 'R$ 24.580',
        change: '+8,2%',
        tone: 'text-emerald-300',
    },
    { label: 'Pedidos', value: '86', change: '-2,4%', tone: 'text-rose-300' },
    {
        label: 'Conversão',
        value: '3,6%',
        change: '+0,4%',
        tone: 'text-emerald-300',
    },
];

const weeklyActivity = [
    { day: 'Seg', height: '42%' },
    { day: 'Ter', height: '68%' },
    { day: 'Qua', height: '52%' },
    { day: 'Qui', height: '82%' },
    { day: 'Sex', height: '61%' },
    { day: 'Sáb', height: '94%' },
    { day: 'Dom', height: '73%' },
];

const recentActivity = [
    {
        initials: 'MC',
        name: 'Mariana Costa',
        action: 'realizou um novo pedido',
        time: 'Há 12 min',
        color: 'bg-violet-500/20 text-violet-200',
    },
    {
        initials: 'RL',
        name: 'Rafael Lima',
        action: 'atualizou o cadastro',
        time: 'Há 38 min',
        color: 'bg-sky-500/20 text-sky-200',
    },
    {
        initials: 'AF',
        name: 'Ana Ferreira',
        action: 'finalizou uma compra',
        time: 'Há 1 hora',
        color: 'bg-amber-500/20 text-amber-200',
    },
];

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
                <img
                    src="/images/FundoLogin.jpg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
                />
                <div className="absolute inset-0 bg-slate-950/75" />

                <div className="relative z-10 flex min-h-screen">
                    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-black/25 p-6 backdrop-blur-xl lg:flex">
                        <a
                            href="/dashboard"
                            className="mb-12 flex items-center gap-3"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 font-bold text-slate-950">
                                V
                            </span>
                            <span className="text-lg font-semibold tracking-wide">
                                Vértice
                            </span>
                        </a>

                        <p className="mb-3 px-3 text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
                            Menu
                        </p>
                        <nav className="space-y-2">
                            <a
                                href="/dashboard"
                                aria-current="page"
                                className="flex items-center gap-3 rounded-xl bg-teal-400/15 px-3 py-3 text-sm font-medium text-teal-200"
                            >
                                <span aria-hidden="true">▦</span>
                                Visão geral
                            </a>
                            <button
                                type="button"
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
                            >
                                <span aria-hidden="true">◷</span>
                                Relatórios
                            </button>
                            <button
                                type="button"
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
                            >
                                <span aria-hidden="true">⚙</span>
                                Configurações
                            </button>
                        </nav>

                        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-sm font-medium">
                                Precisa de ajuda?
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                Acesse o suporte para tirar suas dúvidas.
                            </p>
                            <button
                                type="button"
                                className="mt-4 text-sm font-medium text-teal-300 transition hover:text-teal-200"
                            >
                                Falar com suporte
                            </button>
                        </div>
                    </aside>

                    <div className="min-w-0 flex-1">
                        <header className="flex items-center justify-between border-b border-white/10 bg-black/15 px-5 py-4 backdrop-blur-xl sm:px-8">
                            <div className="flex items-center gap-3 lg:hidden">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400 font-bold text-slate-950">
                                    V
                                </span>
                                <span className="font-semibold">Vértice</span>
                            </div>
                            <p className="hidden text-sm text-slate-400 lg:block">
                                Painel / Visão geral
                            </p>
                            <div className="ml-auto flex items-center gap-3">
                                <button
                                    type="button"
                                    aria-label="Notificações"
                                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10"
                                >
                                    <span aria-hidden="true">♧</span>
                                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-teal-300" />
                                </button>
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-600 text-sm font-semibold text-slate-950">
                                    SA
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-sm font-medium">
                                        Sua conta
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Administrador
                                    </p>
                                </div>
                            </div>
                        </header>

                        <div className="mx-auto max-w-7xl p-5 sm:p-8">
                            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="mb-2 text-sm text-teal-300">
                                        Seu espaço de trabalho
                                    </p>
                                    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                        Visão geral
                                    </h1>
                                    <p className="mt-2 text-sm text-slate-400">
                                        Aqui está o resumo da sua operação.
                                        Dados demonstrativos.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="w-fit rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                                >
                                    Últimos 7 dias{' '}
                                    <span className="ml-2 text-slate-400">
                                        ⌄
                                    </span>
                                </button>
                            </div>

                            <section
                                aria-label="Indicadores"
                                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                            >
                                {metrics.map((metric) => (
                                    <article
                                        key={metric.label}
                                        className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl shadow-black/10 backdrop-blur-xl"
                                    >
                                        <p className="text-sm text-slate-400">
                                            {metric.label}
                                        </p>
                                        <div className="mt-4 flex items-end justify-between gap-3">
                                            <p className="text-3xl font-semibold tracking-tight">
                                                {metric.value}
                                            </p>
                                            <span
                                                className={`text-sm font-medium ${metric.tone}`}
                                            >
                                                {metric.change}
                                            </span>
                                        </div>
                                        <p className="mt-3 text-xs text-slate-500">
                                            em relação à semana passada
                                        </p>
                                    </article>
                                ))}
                            </section>

                            <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                                <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-6">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h2 className="font-semibold">
                                                Atividade semanal
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-400">
                                                Movimentação nos últimos 7 dias
                                            </p>
                                        </div>
                                        <span className="rounded-lg bg-teal-400/10 px-2.5 py-1 text-xs font-medium text-teal-200">
                                            Esta semana
                                        </span>
                                    </div>
                                    <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-white/10 px-1">
                                        {weeklyActivity.map((item, index) => (
                                            <div
                                                key={item.day}
                                                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                                            >
                                                <div
                                                    className={`w-full max-w-10 rounded-t-lg ${
                                                        index === 5
                                                            ? 'bg-teal-300'
                                                            : 'bg-gradient-to-t from-teal-700/70 to-teal-400/70'
                                                    }`}
                                                    style={{
                                                        height: item.height,
                                                    }}
                                                />
                                                <span className="pb-2 text-xs text-slate-500">
                                                    {item.day}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="font-semibold">
                                                Atividade recente
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-400">
                                                Últimas atualizações
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            className="text-sm text-teal-300 hover:text-teal-200"
                                        >
                                            Ver tudo
                                        </button>
                                    </div>
                                    <div className="mt-5 divide-y divide-white/5">
                                        {recentActivity.map((activity) => (
                                            <div
                                                key={activity.name}
                                                className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                                            >
                                                <span
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${activity.color}`}
                                                >
                                                    {activity.initials}
                                                </span>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-medium">
                                                        {activity.name}
                                                    </p>
                                                    <p className="truncate text-xs text-slate-400">
                                                        {activity.action}
                                                    </p>
                                                </div>
                                                <span className="shrink-0 text-xs text-slate-500">
                                                    {activity.time}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
