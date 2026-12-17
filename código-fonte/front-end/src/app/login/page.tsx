'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
export default function LoginPage() {
 const router = useRouter();
 const [credential,setCredential] = useState('');
 const [password,setPassword] = useState('');
 const [error,setError] = useState('');
 const [loading,setLoading] = useState(false);
 async function submit(e: React.FormEvent) {
  e.preventDefault(); setLoading(true); setError('');
  try { const session = await authService.login({credential,password}); sessionStorage.setItem('lastdeal_session',JSON.stringify(session)); router.push(session.companyId ? '/dashboard' : '/'); }
  catch { setError('Não foi possível entrar. Confira os dados e a conexão com o servidor.'); }
  finally { setLoading(false); }
 }
 return <main className="min-h-screen bg-emerald-50 flex items-center justify-center p-4"><section className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md space-y-5">
 <Link href="/" className="text-emerald-800 font-bold">← Voltar para LastDeal</Link>
 <h1 className="text-2xl font-bold">Entrar na sua conta</h1><p className="text-sm text-slate-600">O mesmo formulário atende consumidores e estabelecimentos. Após o login, os parceiros são direcionados ao painel de gestão.</p>
 <form onSubmit={submit} className="space-y-4">
 <label className="block text-sm">E-mail ou usuário<input required value={credential} onChange={e=>setCredential(e.target.value)} className="block w-full border rounded-xl p-3 mt-1" /></label>
 <label className="block text-sm">Senha<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="block w-full border rounded-xl p-3 mt-1" /></label>
 {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
 <button disabled={loading} className="w-full rounded-xl bg-emerald-800 text-white p-3 font-bold">{loading?'Entrando...':'Entrar'}</button>
 </form><p className="text-sm">Ainda não tem conta? <Link href="/register" className="text-emerald-700 underline">Cadastre-se</Link></p><p className="text-sm"><Link href="/register?tipo=estabelecimento" className="text-emerald-800 font-bold underline">Cadastrar meu estabelecimento</Link></p>
 </section></main>;
}
