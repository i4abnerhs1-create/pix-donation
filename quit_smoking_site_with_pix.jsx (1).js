import React, { useEffect, useState } from 'react';

// QuitSmokingSite_with_Pix.jsx
// Versão atualizada: inclui assinatura chamativa com chave PIX (sem mostrar proprietário), cópia rápida
// e QR gerado, além de melhorias visuais. Drop this file into src/ and use as your App component.

export default function QuitSmokingSiteWithPix() {
  const [route, setRoute] = useState('home'); // 'home' | 'app'
  const [isPremium, setIsPremium] = useState(() => {
    try { return JSON.parse(localStorage.getItem('qs_premium')) || false; } catch { return false; }
  });

  useEffect(() => { localStorage.setItem('qs_premium', JSON.stringify(isPremium)); }, [isPremium]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-300 via-amber-100 to-cyan-200 text-slate-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white/90 flex items-center justify-center font-extrabold shadow-lg text-rose-600">QS</div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">QuitSmart</h1>
            <div className="text-xs text-slate-700">Pare de fumar — suporte prático e plano Premium.</div>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <button onClick={() => setRoute('home')} className="px-3 py-2 rounded-lg hover:bg-white/60">Início</button>
          <button onClick={() => setRoute('app')} className="px-3 py-2 rounded-lg bg-white/95 shadow">Abrir app</button>
          <a href="#pricing" className="px-3 py-2 rounded-lg bg-rose-500 text-white">Assine</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {route === 'home' && <Landing isPremium={isPremium} setRoute={setRoute} setIsPremium={setIsPremium} />}
        {route === 'app' && <QuitSmokingApp isPremium={isPremium} setRoute={setRoute} setIsPremium={setIsPremium} />}
      </main>

      <FooterWithPix />
    </div>
  );
}

// ---------- Landing + Pricing (mantidos / estilizados) ----------
function Landing({ isPremium, setRoute, setIsPremium }){
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="space-y-4 p-6">
        <h2 className="text-4xl font-extrabold">Pare de fumar sem perder o ritmo.</h2>
        <p className="text-lg text-slate-700">Planos, suporte e ferramentas para reduzir desejos, economizar dinheiro e reconquistar sua saúde — passo a passo.</p>

        <div className="flex gap-3 mt-4">
          <button onClick={() => setRoute('app')} className="px-5 py-3 rounded-2xl bg-rose-600 text-white font-semibold shadow-lg transform hover:-translate-y-0.5 transition">Começar grátis</button>
          <a href="#pricing" className="px-5 py-3 rounded-2xl border">Ver planos</a>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Benefit title="Economia" text="Veja quanto você economiza por dia, mês e ano." />
          <Benefit title="Saúde" text="Melhorias semanais na respiração e sono." />
          <Benefit title="Motivação" text="Desafios, badges e comunidade." />
        </div>

        <div className="mt-4 text-sm text-slate-600">
          <strong>{isPremium ? 'Você tem Premium' : 'Plano Premium disponível'}</strong>
        </div>
      </div>

      <div className="p-6 bg-white/90 rounded-3xl shadow-2xl ring-1 ring-rose-50">
        <h3 className="font-semibold mb-2">Experimente o app</h3>
        <p className="text-sm text-slate-700 mb-4">Visão rápida do app com diferenciais do Premium destacados.</p>

        <div className="grid grid-cols-2 gap-3">
          <PreviewCard title="Diário de desejos" text="Registre e entenda gatilhos." premium={false} />
          <PreviewCard title="Análises avançadas" text="Tendências e projeções de saúde." premium={true} />
          <PreviewCard title="Recompensas" text="Loja e badges exclusivos." premium={true} />
          <PreviewCard title="Quizzes" text="Conteúdo para manter foco." premium={false} />
        </div>

        <div id="pricing" className="mt-6">
          <h4 className="font-semibold">Planos</h4>
          <Pricing setIsPremium={setIsPremium} />
        </div>
      </div>
    </section>
  );
}

function Benefit({title, text}){
  return (
    <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-3 rounded-lg text-center shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="text-xs text-slate-600">{text}</div>
    </div>
  );
}

function PreviewCard({title, text, premium}){
  return (
    <div className={`p-3 rounded-lg ${premium ? 'border-2 border-rose-200 bg-rose-50':'bg-white'}`}>
      <div className="font-medium">{title} {premium && <span className="text-rose-600 text-xs">Premium</span>}</div>
      <div className="text-xs text-slate-600">{text}</div>
    </div>
  );
}

function Pricing({ setIsPremium }){
  function handleSubscribe(){
    const ok = window.confirm('Confirmar assinatura Premium por R$7,99/mês (era R$20,00)?');
    if(ok){ setIsPremium(true); alert('Assinatura ativada — obrigado!'); }
  }

  return (
    <div className="mt-3 grid md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-white/90 shadow">
        <div className="flex items-baseline gap-3">
          <div className="text-2xl font-extrabold">Grátis</div>
          <div className="text-xs text-slate-600">Funcionalidades básicas</div>
        </div>
        <ul className="mt-3 text-sm text-slate-700 list-disc list-inside space-y-1">
          <li>Quiz inicial e plano simples</li>
          <li>Monitoramento diário básico</li>
          <li>Quizzes e desafios simples</li>
        </ul>
        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 rounded-lg border" onClick={() => window.location.hash = '#app'}>Usar grátis</button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 shadow border-rose-200 transform hover:scale-101 transition">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Premium</div>
            <div className="text-xs text-slate-600">Recomendado para quem quer resultados rápidos</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold">R$7,99</div>
            <div className="text-xs text-slate-500"><s>R$20,00</s> <span className="text-rose-600 font-semibold">(promo)</span></div>
            <div className="text-xs text-slate-600">/mês</div>
          </div>
        </div>

        <ul className="mt-3 text-sm text-slate-700 list-inside space-y-1">
          <li>Planos de redução personalizados</li>
          <li>Coaching diário via mensagens</li>
          <li>Análises detalhadas do progresso</li>
          <li>Recompensas & loja exclusiva</li>
          <li>Acesso à comunidade Premium</li>
        </ul>

        <div className="mt-4 flex gap-2">
          <button onClick={handleSubscribe} className="flex-1 px-4 py-2 rounded-2xl bg-rose-600 text-white font-semibold shadow">Assinar R$7,99</button>
          <button onClick={() => alert('Demo de benefícios do Premium (simulado)')} className="px-4 py-2 rounded-2xl border">Ver demo</button>
        </div>
      </div>
    </div>
  );
}

// --------- App component (mantido) ---------
function QuitSmokingApp({ isPremium, setRoute, setIsPremium }){
  const [step, setStep] = useState('quiz');
  const [answers, setAnswers] = useState({age: '', cigarettesPerDay: '', motivation: ''});
  const [summary, setSummary] = useState(null);
  const [stats, setStats] = useState({days:0, moneySaved:0, avoided:0});

  function handleChange(e){ setAnswers(prev => ({...prev,[e.target.name]: e.target.value})); }

  function submitQuiz(e){
    e.preventDefault();
    const cpdMap = { '0': 0, '1': 3, '6': 8, '11': 15, '21': 25 };
    const cpdKey = answers.cigarettesPerDay || '0';
    const base = cpdMap[cpdKey] || 5;
    const motivFactor = answers.motivation === 'high' ? 0.7 : answers.motivation === 'medium' ? 1 : 1.3;
    const score = Math.round(base * motivFactor);
    const recommendedPlan = score > 10 ? (isPremium ? 'Plano Premium - Redução guiada' : 'Plano Gradual - Considere Premium') : 'Parada imediata com suporte';
    setSummary({score, recommendedPlan});
    setStep('home');
  }

  function startNow(){
    setStats({days:1, moneySaved: calcSaved(answers.cigarettesPerDay || 0, 1), avoided: calcAvoided(answers.cigarettesPerDay || 0, 1)});
    setStep('home');
  }

  function calcSaved(cpd, days){ const price = 0.7; const c = Number(cpd) || 0; return (c * price * days).toFixed(2); }
  function calcAvoided(cpd, days){ return (Number(cpd) || 0) * days; }

  return (
    <div className="max-w-3xl mx-auto bg-white/90 rounded-3xl p-6 shadow-2xl">
      {step === 'quiz' && (
        <div>
          <h1 className="text-2xl font-semibold text-center mb-2">Stop Smoking — Quiz Inicial</h1>
          <p className="text-sm text-center mb-4">Responda rápido para montar seu plano personalizado.</p>
          <form onSubmit={submitQuiz} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium">Idade</span>
              <input name="age" value={answers.age} onChange={handleChange} type="number" min="12" className="mt-1 block w-full rounded-lg border px-3 py-2" placeholder="Ex: 28" required />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Cigarros por dia</span>
              <select name="cigarettesPerDay" value={answers.cigarettesPerDay} onChange={handleChange} className="mt-1 block w-full rounded-lg border px-3 py-2" required>
                <option value="">Selecione...</option>
                <option value="0">0 (já parei)</option>
                <option value="1">1</option>
                <option value="6">6</option>
                <option value="11">11</option>
                <option value="21">21</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Motivação</span>
              <div className="mt-1 flex gap-2">
                <button type="button" onClick={() => setAnswers(prev=>({...prev, motivation: 'low'}))} className={`flex-1 rounded-lg border px-3 py-2 ${answers.motivation==='low'?'ring-2 ring-indigo-400':''}`}>Baixa</button>
                <button type="button" onClick={() => setAnswers(prev=>({...prev, motivation: 'medium'}))} className={`flex-1 rounded-lg border px-3 py-2 ${answers.motivation==='medium'?'ring-2 ring-indigo-400':''}`}>Média</button>
                <button type="button" onClick={() => setAnswers(prev=>({...prev, motivation: 'high'}))} className={`flex-1 rounded-lg border px-3 py-2 ${answers.motivation==='high'?'ring-2 ring-indigo-400':''}`}>Alta</button>
              </div>
            </label>

            <div className="flex justify-between items-center">
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow">Ver plano</button>
              <button type="button" onClick={() => {setAnswers({age:'',cigarettesPerDay:'',motivation:''});}} className="text-sm text-gray-600">Limpar</button>
            </div>
          </form>

          <p className="text-xs mt-4 text-gray-600">Este é um mockup — consulte profissionais de saúde para planos médicos.</p>
        </div>
      )}

      {step === 'home' && (
        <div>
          <header className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Seu Plano</h2>
            <div className="text-right text-xs">
              <div>Score: {summary?.score}</div>
              <div className="text-amber-600">{summary?.recommendedPlan}</div>
            </div>
          </header>

          <main className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-inner border">
              <div className="p-4 bg-gradient-to-b from-purple-50 to-pink-50">
                <h3 className="font-medium mb-2">Iniciar Jornada</h3>
                <p className="text-sm text-gray-600">Toque para começar o dia 1. Monitore desejos, economia e saúde.</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={startNow} className="flex-1 bg-rose-500 text-white py-2 rounded-lg">Iniciar Agora</button>
                  <button onClick={() => alert('Lembretes ativados (simulado)')} className="flex-1 border rounded-lg py-2">Lembrar mais tarde</button>
                </div>
              </div>

              <div className="p-4 grid grid-cols-3 gap-3 bg-white">
                <StatCard label="Dias sem fumar" value={stats.days} />
                <StatCard label="Dinheiro economizado" value={`R$${stats.moneySaved}`} />
                <StatCard label="Cigarros evitados" value={stats.avoided} />
              </div>
            </div>

            <div className="rounded-2xl p-3 bg-white/90 shadow">
              <h4 className="font-medium mb-2">Seções de saúde</h4>
              <div className="grid grid-cols-3 gap-3">
                <Feature iconPlaceholder="🍎" title="Respiração" premium={false} />
                <Feature iconPlaceholder="🧠" title="Humor" premium={false} />
                <Feature iconPlaceholder="📊" title="Análises" premium={true} isPremium={isPremium} />
              </div>
            </div>

            <div className="rounded-2xl p-3 bg-white/90 shadow">
              <h4 className="font-medium mb-2">Jogos & Recompensas</h4>
              <p className="text-sm text-gray-600">Pequenas conquistas — cole badges e ganhe troféus.</p>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 border rounded-lg py-2">Quizzes</button>
                <button onClick={() => {
                  if(!isPremium) return alert('Loja exclusiva disponível apenas no Premium.');
                  alert('Abrindo Loja (simulado)');
                }} className="flex-1 border rounded-lg py-2">Loja de Recompensas</button>
              </div>
            </div>

            <div className="rounded-2xl p-3 bg-white/90 shadow">
              <h4 className="font-medium mb-2">Assinatura</h4>
              <p className="text-sm text-gray-600">Upgrade para Premium por R$7,99/mês — antes R$20,00.</p>
              <div className="mt-3 flex gap-2">
                {isPremium ? (
                  <button onClick={() => { setIsPremium(false); alert('Assinatura cancelada (simulado)'); }} className="px-4 py-2 rounded-lg border">Cancelar Premium</button>
                ) : (
                  <button onClick={() => {
                    const ok = window.confirm('Ativar Premium por R$7,99/mês (era R$20,00)?');
                    if(ok){ setIsPremium(true); alert('Premium ativado — obrigado!'); }
                  }} className="px-4 py-2 rounded-lg bg-rose-600 text-white">Assinar R$7,99</button>
                )}
                <button onClick={() => setRoute('home')} className="px-4 py-2 rounded-lg border">Voltar</button>
              </div>
            </div>

          </main>

          <footer className="mt-4 flex justify-between">
            <button onClick={() => setStep('quiz')} className="text-sm text-gray-600">Rever quiz</button>
            <button onClick={() => { setStep('quiz'); setIsPremium(false); setAnswers({age:'',cigarettesPerDay:'',motivation:''}); }} className="text-sm text-rose-600">Refazer / Reset</button>
          </footer>
        </div>
      )}
    </div>
  );
}

function StatCard({label, value}){
  return (
    <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-3 text-center">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-xs text-gray-600">{label}</div>
    </div>
  );
}

function Feature({iconPlaceholder, title, premium, isPremium}){
  return (
    <div className={`flex flex-col items-center gap-2 p-3 rounded-lg ${premium ? (isPremium ? 'bg-rose-50' : 'bg-white/60 border') : 'bg-white'}`}>
      <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow">{iconPlaceholder}</div>
      <div className="text-xs text-center">{title} {premium && <span className="text-rose-600 text-[10px]">Premium</span>}</div>
    </div>
  );
}

// ---------- Footer com PIX (CHAVE fornecida pelo usuário) ----------
function FooterWithPix(){
  // Chave PIX do pedido do usuário (inserida aqui)
  const pixKey = 'f0f56966-b72c-428f-a9da-39e8e342f17f';
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  function copyPix(){
    navigator.clipboard.writeText(pixKey).then(() => { setCopied(true); setTimeout(()=>setCopied(false), 2000); });
  }

  // Gerador de QR externo simples (usa um serviço público). Em produção, gere QR server-side ou com biblioteca.
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(pixKey)}`;

  return (
    <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-slate-700 mt-8">
      <div className="mb-4">
        <div className="inline-flex items-center gap-3 bg-rose-600 text-white px-5 py-3 rounded-3xl shadow-xl transform hover:scale-102 transition">
          <div className="font-extrabold">Contribua</div>
          <div className="text-xs opacity-90">Ajude a manter o projeto — doações bem-vindas</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center max-w-3xl mx-auto">
        <div className="col-span-2 p-4 bg-white/90 rounded-xl shadow-lg text-left">
          <div className="text-xs text-slate-500">Chave PIX</div>
          <div className="flex items-center justify-between gap-3 mt-1">
            <div className="font-mono truncate">{pixKey}</div>
            <div className="flex gap-2">
              <button onClick={copyPix} className="px-3 py-2 rounded-lg border">Copiar</button>
              <button onClick={() => setShowQR(s => !s)} className="px-3 py-2 rounded-lg bg-rose-600 text-white">{showQR ? 'Ocultar QR' : 'Mostrar QR'}</button>
            </div>
          </div>
          <div className="text-xs text-slate-500 mt-2">Não mostraremos o nome do destinatário — apenas a chave.</div>
          {copied && <div className="text-emerald-600 text-xs mt-2">Chave copiada para a área de transferência!</div>}
        </div>

        <div className="p-4 bg-white/95 rounded-xl shadow-lg flex items-center justify-center">
          {showQR ? (
            <img src={qrSrc} alt="QR code PIX" className="w-40 h-40" />
          ) : (
            <div className="text-xs text-slate-500">Clique em "Mostrar QR" para ver o QR code e pagar rapidamente.</div>
          )}
        </div>

        <div className="md:col-span-3 text-center mt-4">
          <div>© {new Date().getFullYear()} QuitSmart — Apoio e motivação. Não substitui orientação médica.</div>
        </div>
      </div>
    </footer>
  );
}
