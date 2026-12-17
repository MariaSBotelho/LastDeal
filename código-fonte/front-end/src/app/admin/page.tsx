
'use client';

import { useRouter } from 'next/navigation';
import { Leaf, LogOut, Users, Store, Package, LayoutDashboard } from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem('lastdeal_user');
    router.replace('/login');
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <header className="bg-emerald-900 text-white px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Leaf className="w-7 h-7" />
          <div>
            <h1 className="text-xl font-bold">Last Deal</h1>
            <p className="text-xs text-emerald-200">Painel Administrativo</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 px-4 py-2 rounded-lg text-sm"
        >
          <LogOut size={17} />
          Sair
        </button>
      </header>

      <section className="max-w-7xl mx-auto p-6 md:p-10">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Bem-vindo, Administrador!
          </h2>

          <p className="text-gray-500 mt-2">
            Gerencie os estabelecimentos e acompanhe o Last Deal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Store className="text-emerald-700 w-9 h-9 mb-4" />
            <h3 className="font-bold text-gray-800 text-lg">
              Estabelecimentos
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Gerencie os estabelecimentos parceiros cadastrados.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Users className="text-emerald-700 w-9 h-9 mb-4" />
            <h3 className="font-bold text-gray-800 text-lg">
              Usuários
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Acompanhe os usuários da plataforma.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Package className="text-emerald-700 w-9 h-9 mb-4" />
            <h3 className="font-bold text-gray-800 text-lg">
              Produtos
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Acompanhe os produtos anunciados pelos parceiros.
            </p>
          </div>

        </div>

        <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <LayoutDashboard className="text-emerald-700" />
            <h3 className="font-bold text-gray-800 text-lg">
              Visão geral
            </h3>
          </div>

          <p className="text-gray-500 text-sm">
            Este é o espaço administrativo do Last Deal. 
            Em breve, vamos integrar os indicadores e as funcionalidades
            diretamente ao banco de dados.
          </p>
        </div>

      </section>
    </main>
  );
}
