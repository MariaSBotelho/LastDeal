'use client';
import { useState } from 'react';
import Link from 'next/link';
import { productService, ProductResponse } from '@/services/productService';
export default function Buscar() {
 const [query,setQuery]=useState(''); const [results,setResults]=useState<ProductResponse[]>([]);
 const [loading,setLoading]=useState(false); const [error,setError]=useState('');
 async function search(e:React.FormEvent){e.preventDefault();setLoading(true);setError('');try{setResults(await productService.searchProducts(query.trim()));}catch{setError('Não foi possível pesquisar. Verifique a conexão com o servidor.');}finally{setLoading(false)}}
 return <main className="min-h-screen p-6" style={{background:'#F4F0E1'}}><div className="max-w-3xl mx-auto"><Link href="/" className="text-green-800 font-bold">← Voltar para início</Link><h1 className="text-3xl font-black text-green-900 mt-8 mb-5">Buscar produtos e lojas</h1><form onSubmit={search} className="flex gap-2"><input aria-label="Produto ou loja" value={query} onChange={e=>setQuery(e.target.value)} required className="border rounded-xl p-3 flex-1" placeholder="Nome do produto ou estabelecimento"/><button disabled={loading} className="bg-green-800 text-white px-5 rounded-xl">{loading?'Buscando...':'Buscar'}</button></form>{error&&<p role="alert" className="text-red-700 mt-4">{error}</p>}<section className="mt-6 grid gap-3">{results.map(p=><Link key={p.id} href={`/produto/${p.id}`} className="block bg-white rounded-xl p-4 shadow"><strong>{p.name}</strong><p className="text-sm text-gray-600">{p.companyName}</p><span className="text-green-800 underline">Ver produto</span></Link>)}</section></div></main>
}
