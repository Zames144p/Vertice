import { FormEvent, ReactNode, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../layouts/AppLayout';

export default function Perfil() {
    const [activeTab, setActiveTab] = useState<'dados' | 'seguranca' | 'preferencias'>('dados');
    const [savedMessage, setSavedMessage] = useState('');

    const [form, setForm] = useState({
        name: 'Franz Carlo',
        email: 'franz.carlo@vertice.log.br',
        cpf: '000.000.000-00',
        phone: '(86) 99999-0000',
        role: 'Operador Logístico',
        unit: 'CD Central — Teresina / PI',
    });

    const [passwords, setPasswords] = useState({
        current: '',
        newPassword: '',
        confirm: '',
    });

    const [notifications, setNotifications] = useState({
        routeAlerts: true,
        maintenance: true,
        emailDigest: false,
        soundAlerts: true,
    });

    function handleSave(e: FormEvent) {
        e.preventDefault();
        setSavedMessage('Alterações salvas localmente (pronto para ligar ao backend).');
        setTimeout(() => setSavedMessage(''), 3500);
    }

    return (
        <>
            <Head title="Meu Perfil • Vértice" />

            <div className="px-1 pt-1">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Meu <span className="text-teal-300">Perfil</span>
                </h1>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    Gerencie seus dados pessoais, segurança da conta e preferências do painel.
                </p>
            </div>

            <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-600 text-xl font-bold text-slate-950 shadow-lg shadow-teal-500/20">
                        FC
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg font-semibold text-white">{form.name}</h2>
                            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                                Ativo
                            </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                            {form.role} • {form.unit}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">{form.email}</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 sm:text-sm"
                    >
                        Trocar foto
                    </button>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20 sm:text-sm"
                    >
                        Sair da conta
                    </Link>
                </div>
            </section>

            <div className="flex gap-5 overflow-x-auto border-b border-white/10 px-1">
                {[
                    { id: 'dados', label: 'Dados Pessoais' },
                    { id: 'seguranca', label: 'Segurança e Senha' },
                    { id: 'preferencias', label: 'Notificações' },
                ].map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id as typeof activeTab)}
                            className={`relative shrink-0 pb-3 text-xs font-medium transition sm:text-sm ${
                                isActive ? 'text-teal-300' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            {tab.label}
                            {isActive && (
                                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-teal-300" />
                            )}
                        </button>
                    );
                })}
            </div>

            {savedMessage && (
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
                    {savedMessage}
                </div>
            )}

            <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
                <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl sm:p-6">
                    {activeTab === 'dados' && (
                        <form onSubmit={handleSave} className="space-y-4">
                            <h3 className="text-sm font-semibold sm:text-base">
                                Informações do Operador
                            </h3>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        Nome completo
                                    </label>
                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        E-mail
                                    </label>
                                    <input
                                        type="email"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        CPF
                                    </label>
                                    <input
                                        type="text"
                                        value={form.cpf}
                                        readOnly
                                        className="w-full cursor-not-allowed rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-400"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        Telefone / WhatsApp
                                    </label>
                                    <input
                                        type="text"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        Cargo / Função
                                    </label>
                                    <input
                                        type="text"
                                        value={form.role}
                                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        Unidade / Base
                                    </label>
                                    <input
                                        type="text"
                                        value={form.unit}
                                        onChange={(e) => setForm({ ...form, unit: e.target.value })}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                                >
                                    Salvar alterações
                                </button>
                            </div>
                        </form>
                    )}

                    {activeTab === 'seguranca' && (
                        <form onSubmit={handleSave} className="space-y-4">
                            <h3 className="text-sm font-semibold sm:text-base">
                                Alterar Senha
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-xs text-slate-400">
                                        Senha atual
                                    </label>
                                    <input
                                        type="password"
                                        value={passwords.current}
                                        onChange={(e) =>
                                            setPasswords({ ...passwords, current: e.target.value })
                                        }
                                        placeholder="••••••••"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                    />
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs text-slate-400">
                                            Nova senha
                                        </label>
                                        <input
                                            type="password"
                                            value={passwords.newPassword}
                                            onChange={(e) =>
                                                setPasswords({
                                                    ...passwords,
                                                    newPassword: e.target.value,
                                                })
                                            }
                                            placeholder="Mínimo 8 caracteres"
                                            className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs text-slate-400">
                                            Confirmar nova senha
                                        </label>
                                        <input
                                            type="password"
                                            value={passwords.confirm}
                                            onChange={(e) =>
                                                setPasswords({
                                                    ...passwords,
                                                    confirm: e.target.value,
                                                })
                                            }
                                            placeholder="Repita a nova senha"
                                            className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-teal-400/50 focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                                >
                                    Atualizar senha
                                </button>
                            </div>
                        </form>
                    )}

                    {activeTab === 'preferencias' && (
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold sm:text-base">
                                Alertas e Notificações
                            </h3>

                            {[
                                {
                                    key: 'routeAlerts',
                                    title: 'Alertas de desvio e atraso de rota',
                                    desc: 'Receba avisos imediatos quando um veículo sair do trajeto planejado.',
                                },
                                {
                                    key: 'maintenance',
                                    title: 'Manutenção preventiva da frota',
                                    desc: 'Notificações sobre revisões próximas, troca de óleo e documentação.',
                                },
                                {
                                    key: 'emailDigest',
                                    title: 'Resumo diário por e-mail',
                                    desc: 'Receba o fechamento das viagens e indicadores ao final do turno.',
                                },
                                {
                                    key: 'soundAlerts',
                                    title: 'Sinal sonoro para alertas críticos',
                                    desc: 'Tocar um aviso discreto no navegador para ocorrências urgentes.',
                                },
                            ].map((item) => {
                                const enabled =
                                    notifications[item.key as keyof typeof notifications];

                                return (
                                    <div
                                        key={item.key}
                                        className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-3.5"
                                    >
                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                {item.title}
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-400">
                                                {item.desc}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setNotifications({
                                                    ...notifications,
                                                    [item.key]: !enabled,
                                                })
                                            }
                                            aria-pressed={enabled}
                                            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                                                enabled ? 'bg-teal-400' : 'bg-slate-700'
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-slate-950 transition ${
                                                    enabled ? 'translate-x-5' : 'translate-x-0'
                                                }`}
                                            />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
                <div className="flex flex-col gap-4">
                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h3 className="text-sm font-semibold sm:text-base">
                            Resumo da Sessão
                        </h3>
                        <div className="mt-4 space-y-3 text-xs">
                            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                                <span className="text-slate-400">Último acesso</span>
                                <span className="font-medium text-slate-200">Hoje, 17:42</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                                <span className="text-slate-400">Dispositivo</span>
                                <span className="font-medium text-slate-200">Desktop • Windows</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-400">Status da conta</span>
                                <span className="font-medium text-emerald-300">Verificada</span>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-xl backdrop-blur-xl">
                        <h3 className="text-sm font-semibold sm:text-base">
                            Atividade Recente
                        </h3>
                        <ul className="mt-4 space-y-3 text-xs">
                            <li className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                                <p className="font-medium text-slate-200">
                                    Consultou Rastreios e GPS
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">Há 5 minutos</p>
                            </li>
                            <li className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                                <p className="font-medium text-slate-200">
                                    Visualizou Frota e Veículos
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">Há 18 minutos</p>
                            </li>
                            <li className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                                <p className="font-medium text-slate-200">Login realizado</p>
                                <p className="mt-0.5 text-[11px] text-slate-500">Hoje, 17:42</p>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </>
    );
}

Perfil.layout = (page: ReactNode) => <AppLayout>{page}</AppLayout>;
