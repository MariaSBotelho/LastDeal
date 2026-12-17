'use client';
import { lookupCep, CepAddress } from '@/services/cepService';

import { useEffect, useState } from 'react';
import { productService, ProductResponse, ReservationResponse } from '@/services/productService';
import { 
  Menu, X, ShoppingCart, MapPin, Clock, Tag, 
  Search, User, Leaf, Store, Navigation, CheckCircle2, QrCode, ArrowRight 
} from 'lucide-react';
import Link from 'next/link';
import { companyService, CompanyResponse } from '@/services/companyService';

export default function Home() {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [companies, setCompanies] = useState<CompanyResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Estados de Navegação e Modais
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ProductResponse[]>([]);
  
  // Carrinho e Reservas
  const [cartItems, setCartItems] = useState<ProductResponse[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductResponse | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [reserving, setReserving] = useState(false);
  const [lastReservation, setLastReservation] = useState<ReservationResponse | null>(null);

  // Grafo / Distância por CEP
  const [cepModalOpen, setCepModalOpen] = useState(false);
  const [userCep, setUserCep] = useState('');
  const [cepAddress, setCepAddress] = useState<CepAddress | null>(null);
  const [cepError, setCepError] = useState('');
  const [cepLoading, setCepLoading] = useState(false);

  // Métricas Globais de Desperdício do Banco
  const [globalKgSaved, setGlobalKgSaved] = useState<number | null>(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      setLoading(true);
      const data = await productService.getPublicProducts();
      setProducts(data);

   // Busca os estabelecimentos ativos cadastrados no banco
    const companiesData = await companyService.getActiveCompanies();
    setCompanies(companiesData);
      
      // Tenta buscar métricas reais do banco
      const metrics = await productService.getGlobalMetrics().catch(() => null);
      if (metrics && typeof metrics.totalKgSaved === "number") {
        setGlobalKgSaved(metrics.totalKgSaved);
      }
    } catch (err) {
      setError('Erro ao carregar dados do back-end Spring Boot.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // Pesquisa por nome
  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    try {
      const results = await productService.searchProducts(searchQuery);
      setSearchResults(results);
    } catch (err) {
      console.error(err);
    }
  }

  // Consulta de endereço pelo ViaCEP (não calcula distância).
  async function handleCepSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCepError('');
    setCepAddress(null);
    setCepLoading(true);
    try { setCepAddress(await lookupCep(userCep)); }
    catch (err) { setCepError(err instanceof Error ? err.message : 'Erro na consulta.'); }
    finally { setCepLoading(false); }
  }

  // Finalizar Reserva no Carrinho
  async function handleCheckoutCart(e: React.FormEvent) {
    e.preventDefault();
    if (!cartItems.length) return;
    try {
      setReserving(true);
      // Reserva cada item individualmente; não descarta os itens que falharem.
      const pending = [...cartItems];
      let lastSuccessful: ReservationResponse | null = null;
      let successCount = 0;
      for (const item of cartItems) {
        try {
          lastSuccessful = await productService.reserveProduct({
            productId: item.id,
            customerId: 'default-customer-id',
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim()
          });
          pending.splice(pending.findIndex(p => p.id === item.id), 1);
          successCount++;
        } catch (error) { console.error('Falha ao reservar produto', item.id, error); }
      }
      setLastReservation(lastSuccessful);
      setCartItems(pending);
      if (pending.length) {
        alert(`${successCount} reserva(s) confirmada(s). ${pending.length} produto(s) não foram reservados; permanecem no carrinho.`);
        return;
      }
      setCartOpen(false);
    } catch (err) {
      alert('Erro ao efetuar reserva.');
    } finally {
      setReserving(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col text-gray-800" style={{ backgroundColor: '#F4F0E1' }}>
      
      {/* HEADER SUPERIOR */}
      <header className="text-white shadow-md sticky top-0 z-40" style={{ backgroundColor: '#076625' }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          
          {/* Menu Hambúrguer (3 linhas) */}
          <button 
            onClick={() => setMenuOpen(true)}
            className="p-2 hover:bg-emerald-800 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-wider">lastdeal</span>
          </div>

          {/* Ícones Superiores: Grafo/Mapa e Carrinho */}
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => window.location.assign('/cep')}
              className="p-2 hover:bg-emerald-800 rounded-xl transition-colors"
              title="Consultar endereço por CEP"
            >
              <Navigation className="w-5 h-5" />
            </button>

            <button 
              onClick={() => setCartOpen(true)}
              className="p-2 hover:bg-emerald-800 rounded-xl transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MENU LATERAL (GAVETA HAMBÚRGUER) */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-start">
          <div className="w-72 h-full shadow-2xl p-6 flex flex-col justify-between" style={{ backgroundColor: '#F4F0E1' }}>
            <div>
              <div className="flex justify-between items-center mb-8 border-b border-emerald-900/10 pb-4">
                <span className="text-xl font-black" style={{ color: '#076625' }}>lastdeal</span>
                <button onClick={() => setMenuOpen(false)} className="p-1.5 hover:bg-emerald-900/10 rounded-xl">
                  <X className="w-5 h-5" style={{ color: '#076625' }} />
                </button>
              </div>

              <nav className="space-y-2">
                <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-white transition-colors" style={{ backgroundColor: '#076625' }}>
                  <Tag className="w-5 h-5" /> Home
                </Link>
                <Link href="/buscar" onClick={() => setMenuOpen(false)} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-gray-700 hover:bg-emerald-900/10 transition-colors text-left">
                  <Search className="w-5 h-5" /> Buscar Produto/Loja
                </Link>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-gray-700 hover:bg-emerald-900/10 transition-colors">
                  <Store className="w-5 h-5" /> Painel da Loja
                </Link>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-gray-700 hover:bg-emerald-900/10 transition-colors">
                  <User className="w-5 h-5" /> Perfil / Login
                </Link>
              </nav>
            </div>

            <div className="text-xs text-gray-500 text-center border-t border-emerald-900/10 pt-4">
              Barreiro • Belo Horizonte - MG
            </div>
          </div>
          <div className="flex-1" onClick={() => setMenuOpen(false)}></div>
        </div>
      )}

      {/* MODAL DE BUSCA */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-20">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Buscar no Sistema</h3>
              <button onClick={() => setSearchOpen(false)} className="p-1 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input 
                type="text" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nome do produto ou estabelecimento..." 
                className="flex-1 px-4 py-2.5 border rounded-2xl text-sm focus:outline-none focus:ring-2"
              />
              <button type="submit" className="text-white px-5 py-2.5 rounded-2xl text-sm font-bold" style={{ backgroundColor: '#076625' }}>Buscar</button>
            </form>

            <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
              {searchResults.map(item => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-2xl border flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">{item.name}</h4>
                    <span className="text-xs text-gray-500">{item.companyName}</span>
                  </div>
                  <button onClick={() => { setSelectedProduct(item); setSearchOpen(false); }} className="text-xs font-bold text-white px-3 py-1.5 rounded-xl" style={{ backgroundColor: '#076625' }}>Ver</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CÁLCULO DE DISTÂNCIA (GRAFO / CEP) */}
      {cepModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Consultar endereço por CEP</h3>
              <button onClick={() => setCepModalOpen(false)} className="p-1 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-gray-600">Digite um CEP para consultar rua, bairro, cidade e estado:</p>
            <form onSubmit={handleCepSubmit} className="space-y-3">
              <input 
                type="text" 
                required 
                value={userCep} 
                onChange={(e) => setUserCep(e.target.value)} 
                placeholder="30640-000" 
                className="w-full px-4 py-2.5 border rounded-2xl text-sm"
              />
              <button type="submit" className="w-full text-white py-3 rounded-2xl text-xs font-bold shadow-sm" style={{ backgroundColor: '#076625' }}>{cepLoading ? 'Consultando...' : 'Consultar CEP'}</button>
            </form>

            {cepError && <p role="alert" className="text-sm text-red-600">{cepError}</p>}
            {cepAddress && <div className="mt-4 border-t pt-3 text-sm space-y-1">
              <p><strong>CEP:</strong> {cepAddress.cep}</p>
              <p><strong>Rua:</strong> {cepAddress.logradouro || 'Não informado'}</p>
              <p><strong>Bairro:</strong> {cepAddress.bairro || 'Não informado'}</p>
              <p><strong>Cidade:</strong> {cepAddress.localidade} - {cepAddress.uf}</p>
              <p className="text-xs text-gray-500">Consulta de endereço via ViaCEP. Não representa distância ou rota.</p>
            </div>}
          </div>
        </div>
      )}

      {/* CARRINHO LATERAL */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-80 h-full shadow-2xl p-6 flex flex-col justify-between bg-white">
            <div>
              <div className="flex justify-between items-center mb-6 border-b pb-3">
                <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" style={{ color: '#076625' }} /> Meu Carrinho
                </h3>
                <button onClick={() => setCartOpen(false)} className="p-1 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5" /></button>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-20 text-gray-400 text-sm">Carrinho vazio</div>
              ) : (
                <div className="space-y-3 max-h-[50vh] overflow-y-auto">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl border">
                      <div>
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <span className="text-xs font-black" style={{ color: '#076625' }}>R$ {Number(item.priceCurrent).toFixed(2)}</span>
                      </div>
                      <button onClick={() => setCartItems(cartItems.filter((_, i) => i !== idx))} className="text-red-500 text-xs">Remover</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <form onSubmit={handleCheckoutCart} className="border-t pt-4 space-y-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">Seu Nome</label>
                  <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Maria" className="w-full px-3 py-2 border rounded-xl text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">Telefone / WhatsApp</label>
                  <input type="text" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="(31) 99999-9999" className="w-full px-3 py-2 border rounded-xl text-xs" />
                </div>
                <div className="flex justify-between font-bold text-sm pt-2">
                  <span>Total:</span>
                  <span style={{ color: '#076625' }}>R$ {cartItems.reduce((acc, i) => acc + Number(i.priceCurrent), 0).toFixed(2)}</span>
                </div>
                <button type="submit" disabled={reserving} className="w-full text-white font-bold py-3 rounded-2xl text-xs shadow-sm" style={{ backgroundColor: '#076625' }}>
                  {reserving ? 'A processar...' : 'Finalizar Reserva'}
                </button>
              </form>
            )}
          </div>
          <div className="flex-1" onClick={() => setCartOpen(false)}></div>
        </div>
      )}

      {/* CONTEÚDO PRINCIPAL (SEGUINDO ORDEM DO PROTÓTIPO) */}
      <main className="max-w-7xl mx-auto px-4 py-6 flex-1 w-full space-y-8">
        
        {/* 1. CARROSSEL / BANNER DO LAST DEAL */}
        <section className="rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden flex flex-col justify-between" style={{ backgroundColor: '#076625' }}>
          <div className="max-w-xl space-y-3 z-10">
            <span className="bg-white/20 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Sustentabilidade no Barreiro
            </span>
            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              A melhor forma de economizar e salvar comida!
            </h1>
            <p className="text-emerald-100 text-sm">
              Conectamos você aos excedentes diários de comércios locais com descontos imperdíveis.
            </p>
          </div>
        </section>

        {/* 2. CATEGORIAS */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Categorias</h2>
          <div className="grid grid-cols-4 gap-3">
            {['Padarias', 'Hortifrúti', 'Supermercados', 'Refeições'].map((cat, idx) => (
              <div key={idx} className="bg-white p-4 rounded-3xl border border-emerald-900/10 text-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: '#076625' }}>
                  {cat[0]}
                </div>
                <span className="text-xs font-semibold text-gray-700">{cat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. ITENS DISPONÍVEIS (OFERTAS PRÓXIMAS) */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Ofertas Próximas</h2>
            <span className="text-xs text-gray-500 font-medium">{products.length} disponíveis</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl p-5 shadow-sm border border-emerald-900/10 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 bg-emerald-50 text-[#076625] rounded-full">
                      {product.categoryName || 'Excedente'}
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Vence hoje
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-gray-900 line-clamp-1">{product.name}</h3>
                  <p className="text-gray-600 text-xs mt-1 line-clamp-2">{product.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 line-through">R$ {Number(product.priceOld).toFixed(2)}</span>
                    <div className="text-lg font-black" style={{ color: '#076625' }}>R$ {Number(product.priceCurrent).toFixed(2)}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setCartItems([...cartItems, product])} className="bg-gray-100 text-gray-800 text-xs font-bold px-3 py-2 rounded-2xl">+ Carrinho</button>
                    <button onClick={() => setSelectedProduct(product)} className="text-white text-xs font-bold px-3 py-2 rounded-2xl shadow-sm" style={{ backgroundColor: '#076625' }}>Reservar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. LOJAS PRÓXIMAS */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Lojas Próximas no Barreiro
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {companies.length > 0 ? (
              companies.map((store) => (
                <div
                  key={store.id}
                  className="bg-white p-4 rounded-3xl border border-emerald-900/10 text-center shadow-sm"
                >
                  <Store
                    className="w-6 h-6 mx-auto mb-2"
                    style={{ color: '#076625' }}
                  />

                  <h4 className="font-bold text-xs text-gray-800 line-clamp-1">
                    {store.name}
                  </h4>

                  <span className="text-[10px] text-gray-500">
                    {store.addressNeighbor} • {store.addressCity}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 col-span-full">
                Nenhum estabelecimento ativo encontrado.
              </p>
            )}
          </div>
        </section>

        <section className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-5"><div><p className="font-extrabold text-emerald-900 text-xl">Tem um comércio? Faça parte do LastDeal.</p><p className="text-sm text-emerald-800 mt-1">Publique excedentes, acompanhe reservas e confirme retiradas.</p></div><div className="flex flex-wrap gap-2"><Link href="/register?tipo=estabelecimento" className="rounded-xl bg-emerald-800 text-white font-bold px-5 py-3 text-sm">Cadastrar estabelecimento</Link><Link href="/login?tipo=estabelecimento" className="rounded-xl border border-emerald-700 text-emerald-900 font-bold px-5 py-3 text-sm">Entrar como parceiro</Link></div></section>

        {/* 5. CONTABILIZAÇÃO DE ALIMENTOS SALVOS NO FINAL */}
        <section className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-sm text-center space-y-3">
          <div className="flex justify-center items-center gap-2" style={{ color: '#076625' }}>
            <Leaf className="w-6 h-6" />
            <h3 className="font-extrabold text-lg">Nosso Impacto Ecológico Total</h3>
          </div>
          <p className="text-xs text-gray-600 max-w-md mx-auto">
            Peso dos lotes com retirada confirmada pelos estabelecimentos:
          </p>
          <div className="text-3xl font-black" style={{ color: '#076625' }}>
            {globalKgSaved === null ? "Dados indisponíveis" : `${globalKgSaved.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} kg de alimentos retirados`}
          </div>
        </section>

      </main>

      {/* MODAL DE RESERVA E GERAÇÃO DE CÓDIGO */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Reservar Lote</h3>
            
            {lastReservation ? (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 mx-auto" style={{ color: '#076625' }} />
                <h4 className="font-bold text-emerald-900">Loja Notificada com Sucesso!</h4>
                <p className="text-xs text-gray-600">Apresente este código na retirada:</p>
                <div className="bg-white py-2 px-4 rounded-xl font-mono text-xl font-bold tracking-widest border" style={{ color: '#076625' }}>
                  {lastReservation.reservationCode}
                </div>
                <button onClick={() => { setSelectedProduct(null); setLastReservation(null); loadInitialData(); }} className="w-full text-white text-xs font-bold py-2.5 rounded-xl mt-2" style={{ backgroundColor: '#076625' }}>Concluir</button>
              </div>
            ) : (
              <form onSubmit={async (e) => {
                e.preventDefault();
                setReserving(true);
                const res = await productService.reserveProduct({
                  productId: selectedProduct.id,
                  customerId: 'cust-1',
                  customerName,
                  customerPhone
                });
                setLastReservation(res);
                setReserving(false);
              }} className="space-y-3">
                <p className="text-xs text-gray-600">Produto: <strong className="text-gray-900">{selectedProduct.name}</strong></p>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">Seu Nome</label>
                  <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Maria" className="w-full px-3 py-2 border rounded-xl text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">Telefone / WhatsApp</label>
                  <input type="text" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="(31) 99999-9999" className="w-full px-3 py-2 border rounded-xl text-xs" />
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setSelectedProduct(null)} className="flex-1 bg-gray-100 py-2.5 rounded-xl text-xs font-semibold">Cancelar</button>
                  <button type="submit" disabled={reserving} className="flex-1 text-white py-2.5 rounded-xl text-xs font-bold" style={{ backgroundColor: '#076625' }}>{reserving ? 'A reservar...' : 'Confirmar Reserva'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* RODAPÉ */}
      <footer className="border-t border-emerald-900/10 py-6 text-center text-xs text-gray-500 mt-12">
        <p>Last Deal • Barreiro, Belo Horizonte - MG</p>
      </footer>
    </div>
  );
}