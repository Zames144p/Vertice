import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import RegisterModal from '../components/RegistroModal';

function formatCpf(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11);

    return digits
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1-$2');
}

export default function Login() {
    const [btnPos, setBtnPos] = useState({ x: 0, y: 0, hovered: false });
    const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        cpf: '',
        password: '',
    });

    function handleBtnMove(e: React.MouseEvent<HTMLButtonElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        setBtnPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            hovered: true,
        });
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/login');
    }

    // Mostra o círculo apenas quando o mouse está na tela e FORA do botão
    const showRing = cursor.visible && !btnPos.hovered;

    return (
        <>
            <Head title="Login" />
            <span
                className="pointer-events-none fixed left-0 top-0 z-50 hidden h-8 w-8 rounded-full border border-white/60 transition-[transform,opacity] duration-150 ease-out md:block"
                style={{
                    transform: `translate(${cursor.x - 16}px, ${cursor.y - 16}px)`,
                    opacity: showRing ? 1 : 0,
                }}
            />
            <span
                className="pointer-events-none fixed left-0 top-0 z-50 hidden h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-150 md:block"
                style={{
                    transform: `translate(${cursor.x - 3}px, ${cursor.y - 3}px)`,
                    opacity: showRing ? 1 : 0,
                }}
            />

            <img
                src="/images/FundoLogin.jpg"
                alt="Fundo Logística Vértice"
                className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f11] via-[#0a0f11]/92 via-45% sm:via-30% to-[#0a0f11]/35" />
            <div className="relative z-10 flex min-h-screen w-full flex-col justify-between px-6 py-10 sm:px-12 md:px-16 lg:w-[52%] lg:max-w-2xl lg:pl-20 xl:pl-28">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#2cc4c9]/85 uppercase">
                    <span>Gestão</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2cc4c9] animate-pulse" />
                    <span>Logística</span>
                </div>
                <div className="my-auto w-full max-w-sm py-8">
                    <div className="mb-8 flex flex-col items-start">
                        <img
                            src="/images/LogoVertice.png"
                            alt="Vértice"
                            className="h-14 w-auto -ml-4 object-contain"
                        />
                    </div>
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Faça seu Login
                        </h1>
                        <p className="mt-2 text-sm text-gray-400">
                            Por favor, informe suas credenciais para acessar o painel.
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="cpf"
                                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-300"
                            >
                                CPF
                            </label>
                            <input
                                id="cpf"
                                type="text"
                                inputMode="numeric"
                                maxLength={14}
                                value={formatCpf(data.cpf)}
                                onChange={(e) => setData('cpf', e.target.value.replace(/\D/g, '').slice(0, 11))}
                                placeholder="000.000.000-00"
                                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-gray-500 backdrop-blur-md transition-all duration-200 focus:border-[#2cc4c9] focus:bg-white/15 focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                            />
                            {errors.cpf && (
                                <p className="mt-1.5 text-xs text-red-400 font-medium">
                                    {errors.cpf}
                                </p>
                            )}
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="text-xs font-semibold uppercase tracking-wider text-gray-300"
                                >
                                    Senha
                                </label>
                                <Link
                                    href="/forgot-password"
                                    className="text-xs text-[#2cc4c9] hover:text-[#a8e6e2] transition-colors duration-200 font-medium"
                                >
                                    Esqueci minha senha
                                </Link>
                            </div>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-gray-500 backdrop-blur-md transition-all duration-200 focus:border-[#2cc4c9] focus:bg-white/15 focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                            />
                            {errors.password && (
                                <p className="mt-1.5 text-xs text-red-400 font-medium">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            onMouseMove={handleBtnMove}
                            onMouseLeave={() => setBtnPos((prev) => ({ ...prev, hovered: false }))}
                            className="relative mt-6 w-full overflow-hidden rounded-full bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] py-3.5 text-sm font-bold tracking-wider text-white shadow-[0_4px_20px_rgba(44,196,201,0.25)] transition-all duration-300 hover:shadow-[0_6px_25px_rgba(44,196,201,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span
                                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0a0f11] transition-[width,height,opacity] duration-200"
                                style={{
                                    left: btnPos.x,
                                    top: btnPos.y,
                                    width: btnPos.hovered ? '48px' : '0px',
                                    height: btnPos.hovered ? '48px' : '0px',
                                    opacity: btnPos.hovered ? 0.9 : 0,
                                }}
                            />

                            <span className="relative z-10 flex items-center justify-center gap-1.5">
                                {processing ? 'AUTENTICANDO...' : 'ENTRAR →'}
                            </span>
                        </button>

                        <div className="pt-2 text-center">
                            <p className="text-sm text-gray-400">
                                Não tem uma conta?{' '}
                                <button
                                    type="button"
                                    onClick={() => setIsRegisterOpen(true)}
                                    className="font-semibold text-[#2cc4c9] transition-colors duration-200 hover:text-[#a8e6e2] hover:underline"
                                >
                                    Cadastre-se
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
                <div className="flex items-center justify-between w-full max-w-sm text-[10px] sm:text-xs text-gray-500 font-medium">
                    <span>© {new Date().getFullYear()} Vértice Logística</span>
                    <span className="text-gray-600">@ZamesINC</span>
                </div>
                <RegisterModal
                    isOpen={isRegisterOpen}
                    onClose={() => setIsRegisterOpen(false)}
                />
            </div>
        </>
    );
}
