import { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';

interface AppLayoutProps {
    children: ReactNode;
}

const navItems = [
    { label: 'Visão Geral', href: '/dashboard', icon: '▦' },
    { label: 'Frotas e Veículos', href: '/frotas', icon: '🚚' },
    { label: 'Rastreios e GPS', href: '/rastreios', icon: '⌖' },
    { label: 'Cargas e Pedidos', href: '/cargas', icon: '▣' },
    { label: 'Motoristas', href: '/motoristas', icon: '◎' },
    { label: 'Ocorrências', href: '/ocorrencias', icon: '⚠' },
    { label: 'Relatórios e Custos', href: '/relatorios', icon: '↗' },
    { label: 'Configurações', href: '/configuracoes', icon: '⚙' },
];

export default function AppLayout({ children }: AppLayoutProps) {
    const { url } = usePage();

    return (
        <main className="relative h-screen overflow-hidden bg-slate-950 text-white">
            <img
                src="/images/FundoLogin.jpg"
                alt=""
                aria-hidden="true"
                className="fixed inset-0 h-full w-full object-cover object-center opacity-25"
            />
            <div className="fixed inset-0 bg-slate-950/80" />

            <div className="relative z-10 flex h-full flex-col gap-4 p-4 sm:p-5">
                <header className="flex shrink-0 flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 shadow-xl backdrop-blur-xl sm:px-6">
                    <Link href="/dashboard" className="flex items-center gap-3 pr-2">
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
                    </Link>

                    <div className="order-3 flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 sm:order-2 sm:max-w-md sm:flex-1">
                        <span className="text-xs text-slate-400">⌕</span>
                        <input
                            type="text"
                            placeholder="Pesquisar veículos, motoristas, rotas, NF-e..."
                            className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:text-sm"
                        />
                    </div>

                    <div className="order-2 ml-auto flex items-center gap-3 sm:order-3">
                        <button
                            type="button"
                            className="rounded-xl bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                        >
                            + Nova Viagem
                        </button>
                        <div className="flex items-center gap-2.5 pl-1">
                            <Link
                                href="/perfil"
                                prefetch
                                className="flex items-center gap-2.5 rounded-xl px-2 py-1 pl-1.5 transition hover:bg-white/5"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-600 text-xs font-bold text-slate-950">
                                    FC
                                </div>
                                <div className="hidden leading-tight md:block">
                                    <p className="text-xs font-medium">Franz Carlo</p>
                                    <p className="text-[11px] text-slate-400">Operador</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </header>

                <div className="flex min-h-0 flex-1 gap-4">
                    <aside className="hidden w-60 shrink-0 flex-col rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-xl backdrop-blur-xl lg:flex">
                        <nav className="space-y-1.5">
                            {navItems.map((item) => {
                                const isActive = url.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${isActive
                                            ? 'font-medium text-teal-200'
                                            : 'text-slate-300 hover:text-white'
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="activeNavPill"
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 32,
                                                }}
                                                className="absolute inset-0 rounded-xl border border-teal-400/30 bg-teal-400/15"
                                            />
                                        )}
                                        <span
                                            aria-hidden="true"
                                            className="relative z-10 w-4 text-center text-xs"
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="relative z-10">{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-auto border-t border-white/10 pt-4">
                            <div className="flex items-center gap-2 px-1">
                                <Link
                                    href="/perfil"
                                    prefetch
                                    className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1 transition hover:bg-white/5"
                                >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-600 text-xs font-bold text-slate-950">
                                        FC
                                    </div>
                                    <div className="min-w-0 flex-1 leading-tight">
                                        <p className="truncate text-sm font-medium">Franz Carlo</p>
                                        <p className="text-xs text-slate-400">Operador</p>
                                    </div>
                                </Link>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    title="Sair"
                                    aria-label="Sair"
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-4 w-4"
                                    >
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                        <polyline points="16 17 21 12 16 7" />
                                        <line x1="21" y1="12" x2="9" y2="12" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                    </aside>

                    <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto pr-1 pb-2">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={url}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="flex flex-col gap-4"
                            >
                                {children}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </main>
    );
}
