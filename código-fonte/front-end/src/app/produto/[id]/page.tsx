'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productService } from '@/services/productService';
import { ProductResponse } from '@/types';
import { ArrowLeft, MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<ProductResponse | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Formulário de Reserva
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [reserving, setReserving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        // Busca todos os produtos públicos e filtra pelo ID selecionado
        const products = await productService.getPublicProducts();
        const found = products.find((p) => p.id === productId);
        if (found) setProduct(found);
      } catch (err) {
        console.error('Erro ao carregar detalhes do produto', err);
      } finally {
        setLoading(false);
      }
    }
    if (productId) fetchProduct();
  }, [productId]);

  async function handleReserve(e: React.FormEvent) {
    e.preventDefault();
    if (!product) return;

    try {
      setReserving(true);
      await productService.reserveProduct({
        productId: product.id,
        customerName,
        customerPhone,
      });
      setSuccess(true);
    } catch (err) {
      alert('Erro ao processar reserva. Tente novamente.');
      console.error(err);
    } finally {
      setReserving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-emerald-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Produto não encontrado</h2>
        <button 
          onClick={() => router.push('/')}
          className="text-emerald-600 hover:underline text-sm font-medium flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar para a vitrine
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => router.push('/')}
          className="text-gray-600 hover:text-emerald-600 text-sm font-medium flex items-center gap-1 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar para ofertas
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">
              {product.categoryName || 'Excedente do Dia'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">{product.name}</h1>
            <p className="text-gray-600 text-base mt-2">{product.description}</p>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 space-y-2">
            <div className="flex items-center text-sm text-gray-700 gap-2">
              <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Estabelecimento: <strong className="text-gray-900">{product.companyName}</strong> (Barreiro - BH)</span>
            </div>
            <div className="flex items-center text-sm text-gray-700 gap-2">
              <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Validade/Retirada: <strong className="text-gray-900">Até hoje</strong></span>
            </div>
          </div>

          <div className="flex items-baseline justify-between border-t border-b border-gray-100 py-4">
            <div>
              <span className="text-xs text-gray-400 line-through">Preço Original: R$ {Number(product.priceOld).toFixed(2)}</span>
              <div className="text-3xl font-black text-emerald-600">
                R$ {Number(product.priceCurrent).toFixed(2)}
              </div>
            </div>
            <span className="text-xs bg-amber-50 text-amber-800 font-semibold px-3 py-1.5 rounded-lg border border-amber-200">
              Economia sustentável
            </span>
          </div>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-900">Reserva Confirmada com Sucesso!</h3>
              <p className="text-sm text-emerald-700">
                Guarde seu comprovativo e dirija-se ao estabelecimento <strong className="font-semibold">{product.companyName}</strong> para efetuar o pagamento e retirada presencial.
              </p>
              <button
                onClick={() => router.push('/')}
                className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors"
              >
                Voltar à Vitrine
              </button>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="space-y-4">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Dados para Retirada</h3>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: Maria Botelho"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Telefone / WhatsApp</label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Ex: (31) 99999-8888"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={reserving}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors shadow-sm disabled:opacity-50 text-sm mt-2"
              >
                {reserving ? 'Processando Reserva...' : 'Garantir e Reservar Este Lote'}
              </button>
            </form>
          )}

          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Transação segura e direta com o comerciante local.</span>
          </div>
        </div>
      </div>
    </div>
  );
}