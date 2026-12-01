'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/auth';

// --- Rotas do App ---
const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DEVOCIONAL: '/devocional',
  TESTEMUNHO: '/testemunho',
  AVISOS: '/avisos',
  AGENDA: '/agenda',
} as const;

type RouteKey = keyof typeof ROUTES;

// --- Bottom Tab Navigator (barra inferior) ---
function BottomTabNavigator({ activeKey, onSelect }: { activeKey: RouteKey; onSelect: (key: RouteKey) => void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0f] z-[1000] px-4 py-2 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full px-2 sm:px-0">
        {/* Centro: logo da igreja */}
        <div className="flex-1 flex justify-center">
          <img src="/img/logo-fundo.png" alt="Igreja" className="h-[32px] w-auto" />
        </div>

        {/* Tabs navegáveis */}
        <div className="flex gap-2 sm:hidden">
          {Object.entries(ROUTES).map(([key, href]) => (
            <button
              key={key}
              onClick={() => onSelect(key as RouteKey)}
              className={`rounded bg-transparent border border-white/20 px-2 py-1 text-xs text-white hover:bg-white/10 transition-colors ${
                activeKey === key ? 'bg-[#e50914] text-white font-bold' : ''
              }`}
            >
              {key === 'HOME' ? 'Avisos' : key === 'LOGIN' ? 'Sair' : key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Telas internas (simples, conforme solicitado)
// ============================================================

function AvisosScreen() {
  return (
    <div className="px-4 py-8 max-w-md mx-auto text-white">
      <h2 className="text-xl font-bold mb-6">Avisos da Igreja</h2>
      <div className="space-y-3">
        <div className="border border-white/10 rounded-lg p-4 bg-white/5">
          <h3 className="font-semibold mb-1">Culto de Domingo</h3>
          <p className="text-sm text-gray-400">Domingo, 18h - Local: Salão Principal</p>
        </div>
        <div className="border border-white/10 rounded-lg p-4 bg-white/5">
          <h3 className="font-semibold mb-1">Oração Midweek</h3>
          <p className="text-sm text-gray-400">Quarta-feira, 19h30</p>
        </div>
      </div>
      <p className="mt-8 text-xs text-gray-500">Em breve: feed de avisos sincronizado com o painel administrativo.</p>
    </div>
  );
}

function DevocionalScreen() {
  const [mostraAlerta, setMostraAlerta] = useState(false);

  return (
    <div className="px-4 py-8 max-w-md mx-auto text-white flex flex-col items-center">
      <h2 className="text-xl font-bold mb-6 text-center">Devocional Diário</h2>

      {/* Alerta/notificação estilo "recebeu mensagem" */}
      {mostraAlerta && (
        <div className="mb-6 p-4 rounded-lg bg-[#e50914]/20 border border-white/10 text-center shadow-lg animate-pulse">
          <span className="text-[#e50914] font-bold text-sm">🔔 Devocional disponível!</span>
          <p className="text-sm mt-2">Toque para ler o devocional de hoje.</p>
        </div>
      )}

      <div className="border border-white/10 rounded-lg p-6 bg-white/5 text-center flex-1 flex flex-col justify-center">
        <h3 className="font-semibold text-lg mb-2">Salmos 23:1</h3>
        <p className="text-gray-300 italic mb-4">"O Senhor é o meu Pastor, nada me faltará."</p>

        <button
          onClick={() => setMostraAlerta(true)}
          className="px-6 py-2 rounded bg-[#e50914] text-white font-bold text-sm hover:bg-red-700 transition-all"
        >
          Ler devocional completo
        </button>
      </div>

      <p className="mt-6 text-xs text-gray-500 text-center">
        Receba uma notificação diária clicando em "Ler devocional completo".
      </p>
    </div>
  );
}

function TestemunhoScreen() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;

    try {
      const { error } = await supabase.from('testimonios').insert([
        { nome, mensagem, created_at: new Date().toISOString() },
      ]);
      if (error) throw error;
      setEnviado(true);
      setNome('');
      setMensagem('');
    } catch (err: any) {
      alert('Erro ao enviar: ' + err.message);
    }
  };

  return (
    <div className="px-4 py-8 max-w-md mx-auto text-white">
      <h2 className="text-xl font-bold mb-6">Enviar Testemunho</h2>

      {enviado ? (
        <div className="p-4 rounded-lg bg-green-900/20 border border-green-500/30 text-green-300 text-center">
          <p className="font-semibold mb-2">Obrigado!</p>
          <p className="text-sm">Seu testemunho foi enviado para a igreja.</p>
          <button
            onClick={() => setEnviado(false)}
            className="mt-3 text-xs underline text-white/70 hover:text-white"
          >
            Enviar outro
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-white/80">Seu nome</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Digite seu nome"
              className="w-full bg-white/5 border border-white/10 p-2 rounded text-white focus:outline-none focus:border-[#e50914]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white/80">Seu testemunho</label>
            <textarea
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Conte brevemente o que Deus fez na sua vida..."
              rows={5}
              className="w-full bg-white/5 border border-white/10 p-2 rounded text-white focus:outline-none focus:border-[#e50914]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#e50914] text-white py-3 rounded font-bold hover:bg-red-700 transition-all disabled:opacity-50"
          >
            Enviar para a Igreja
          </button>
        </form>
      )}
    </div>
  );
}

function AgendaScreen() {
  return (
    <div className="px-4 py-8 max-w-md mx-auto text-white">
      <h2 className="text-xl font-bold mb-6">Agenda de Eventos</h2>
      <div className="space-y-3">
        <div className="border border-white/10 rounded-lg p-4 bg-white/5">
          <h3 className="font-semibold mb-1">Batismo nas Águas</h3>
          <p className="text-sm text-gray-400">Sábado, 10h - Piscina Batismal</p>
        </div>
        <div className="border border-white/10 rounded-lg p-4 bg-white/5">
          <h3 className="font-semibold mb-1">Conferência de Mulheres</h3>
          <p className="text-sm text-gray-400">Domingo, 14h - Auditório</p>
        </div>
      </div>
      <p className="mt-8 text-xs text-gray-500">Em breve: agenda sincronizada com o painel administrativo.</p>
    </div>
  );
}

function LoginScreen({ router }: { router: ReturnType<typeof useRouter> }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [modo, setModo] = useState<'login' | 'cadastro'>('login');
  const [erro, setErro] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    try {
      if (modo === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push('/');
      } else {
        const { error } = await supabase.auth.signUp({ email, password, options: { data: { name: nome } } });
        if (error) throw error;
        alert('Cadastro realizado! Faça login.');
        setModo('login');
      }
    } catch (err: any) {
      setErro(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">{modo === 'login' ? 'Entrar' : 'Criar Conta'}</h1>
        {erro && <p className="text-red-400 text-sm text-center">{erro}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          {modo === 'cadastro' && (
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Nome"
              className="w-full bg-white/5 border border-white/10 p-2 rounded text-white"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            className="w-full bg-white/5 border border-white/10 p-2 rounded text-white"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            className="w-full bg-white/5 border border-white/10 p-2 rounded text-white"
          />
          <button
            type="submit"
            className="w-full bg-[#e50914] text-white py-2 rounded font-bold hover:bg-red-700 transition-all"
          >
            {modo === 'login' ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>
        <button
          onClick={() => setModo(modo === 'login' ? 'cadastro' : 'login')}
          className="text-center text-sm underline text-white/70 hover:text-white"
        >
          {modo === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
        </button>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="px-4 py-8 max-w-md mx-auto text-white">
      <h2 className="text-xl font-bold mb-6">Bem-vindo</h2>
      <p className="text-gray-400 mb-8">Selecione uma opção abaixo no menu inferior.</p>
      <div className="grid grid-cols-2 gap-4">
        <button className="border border-white/10 rounded-lg p-4 text-center hover:bg-white/5 transition-colors">
          📢 Avisos
        </button>
        <button className="border border-white/10 rounded-lg p-4 text-center hover:bg-white/5 transition-colors">
          📅 Agenda
        </button>
        <button className="border border-white/10 rounded-lg p-4 text-center hover:bg-white/5 transition-colors">
          📖 Devocional
        </button>
        <button className="border border-white/10 rounded-lg p-4 text-center hover:bg-white/5 transition-colors">
          ✍️ Testemunho
        </button>
      </div>
    </div>
  );
}

// ============================================================
// Layout Principal com Auth Guard
// ============================================================

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [activeTab, setActiveTab] = useState<RouteKey>('AVISOS');
  const [checkedSession, setCheckedSession] = useState(false);

  // Verifica sessão ao montar
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata?.name || session.user.email!.split('@')[0],
        });
      } else {
        setUser(null);
      }
      setCheckedSession(true);
    });
  }, []);

  // Se usuário logado e tentou acessar /login, redireciona para /
  if (user && activeTab === 'LOGIN') {
    setActiveTab('AVISOS');
  }

  // Enquanto verifica sessão, mostra loading
  if (!checkedSession) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-white">
        Carregando sessão...
      </div>
    );
  }

  // Se não está logado, mostra tela de login (sem bottom tabs)
  if (!user) {
    return <LoginScreen router={router} />;
  }

  // Usuário logado: mostra app com navegação
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setActiveTab('AVISOS');
    router.push('/');
  };

  return (
    <>
      {/* Header simples */}
      <header className="px-4 py-4 bg-[#0a0a0f] border-b border-white/10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/img/logo-fundo.png" alt="Igreja" className="h-8 w-auto" />
            <span className="text-sm font-semibold text-white">Igreja App</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">Bem-vindo, {user.name}</span>
            <button onClick={handleLogout} className="text-xs text-[#e50914] hover:underline">Sair</button>
          </div>
        </div>
      </header>

      {/* Conteúdo da tela ativa */}
      <div className="pt-4">
        {activeTab === 'AVISOS' && <AvisosScreen />}
        {activeTab === 'DEVOCIONAL' && <DevocionalScreen />}
        {activeTab === 'TESTEMUNHO' && <TestemunhoScreen />}
        {activeTab === 'AGENDA' && <AgendaScreen />}
        {activeTab === 'HOME' && <HomeScreen />}
        {activeTab === 'LOGIN' && null}
      </div>

      {/* Bottom Tab Navigator */}
      <BottomTabNavigator activeKey={activeTab} onSelect={setActiveTab} />
    </>
  );
}