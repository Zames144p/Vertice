import { useForm } from '@inertiajs/react';
import Modal from './Modal';

interface RegisterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        cpf: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/registro', {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Criar Conta"
            subtitle="Preencha seus dados para acessar o Vértice."
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                        Nome completo
                    </label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Seu nome"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#2cc4c9] focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                        CPF
                    </label>
                    <input
                        type="text"
                        value={data.cpf}
                        onChange={(e) => setData('cpf', e.target.value)}
                        placeholder="000.000.000-00"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#2cc4c9] focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                    />
                    {errors.cpf && <p className="mt-1 text-xs text-red-400">{errors.cpf}</p>}
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                        E-mail
                    </label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="voce@email.com"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#2cc4c9] focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                            Senha
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#2cc4c9] focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                            Confirmar
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#2cc4c9] focus:outline-none focus:ring-1 focus:ring-[#2cc4c9]"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="mt-2 w-full rounded-full bg-gradient-to-r from-[#009da8] via-[#2cc4c9] to-[#80e5e0] py-3 text-sm font-bold tracking-wider text-white transition hover:brightness-110 disabled:opacity-60"
                >
                    {processing ? 'CADASTRANDO...' : 'CRIAR CONTA'}
                </button>
            </form>
        </Modal>
    );
}
