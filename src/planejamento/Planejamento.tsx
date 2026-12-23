import React, { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, MessageCircle, Video } from 'lucide-react';
import { diaDeGravacao, dias, proximasDatas, videosParaGravar, type Dia, type Midia, type Post, type Situacao } from './posts';

const MIDIA = '/planejamento/midia/';

const paraData = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
};
const semana = (iso: string, estilo: 'short' | 'long') =>
  paraData(iso).toLocaleDateString('pt-BR', { weekday: estilo }).replace('.', '');
const diaMes = (iso: string) => paraData(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
const hojeIso = () => {
  const h = new Date();
  return [h.getFullYear(), String(h.getMonth() + 1).padStart(2, '0'), String(h.getDate()).padStart(2, '0')].join('-');
};
const linkWhatsApp = (texto: string) => `https://wa.me/?text=${encodeURIComponent(texto)}`;

const situacoes: Record<Situacao, { texto: string; selo: string; ponto: string }> = {
  pronto: { texto: 'Pronto para postar', selo: 'bg-brand-emerald-light text-emerald-900', ponto: 'bg-brand-emerald' },
  confirmar: { texto: 'Falta confirmar', selo: 'bg-amber-100 text-amber-900', ponto: 'bg-amber-400' },
  gravar: { texto: 'Falta gravar', selo: 'bg-blue-100 text-blue-900', ponto: 'bg-blue-400' },
  postado: { texto: 'Já postado', selo: 'bg-gray-200 text-gray-700', ponto: 'bg-gray-400' },
};

const Galeria: React.FC<{ midias: Midia[]; titulo: string }> = ({ midias, titulo }) => {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const irPara = (i: number) =>
    trilho.current?.scrollTo({ left: i * trilho.current.clientWidth, behavior: 'smooth' });
  const varias = midias.length > 1;
  if (midias.length === 0) {
    return (
      <a
        href="#gravar"
        className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-2xl bg-blue-50 p-6 text-center text-brand-navy"
      >
        <Video className="w-10 h-10" />
        <span className="font-semibold">O Marcelo grava este vídeo em {diaMes(diaDeGravacao.data)}</span>
        <span className="text-sm underline">Ver o que gravar</span>
      </a>
    );
  }
  const seta =
    'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-brand-navy shadow flex items-center justify-center disabled:opacity-0';

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden bg-brand-navy-dark">
        <div
          ref={trilho}
          onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex overflow-x-auto snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {midias.map((m, i) => (
            <div key={m.arquivo} className="w-full shrink-0 snap-center">
              {m.tipo === 'video' ? (
                <video
                  src={MIDIA + m.arquivo}
                  poster={m.capa && MIDIA + m.capa}
                  controls
                  playsInline
                  preload="none"
                  aria-label={titulo}
                  className="block w-full aspect-[9/16] object-cover"
                />
              ) : (
                <img
                  src={MIDIA + m.arquivo}
                  alt={varias ? `${titulo}, imagem ${i + 1} de ${midias.length}` : titulo}
                  loading="lazy"
                  className="block w-full aspect-[3/4] object-cover"
                />
              )}
            </div>
          ))}
        </div>
        {varias && (
          <>
            <button type="button" aria-label="Imagem anterior" disabled={atual === 0} onClick={() => irPara(atual - 1)} className={`${seta} left-2`}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Próxima imagem" disabled={atual === midias.length - 1} onClick={() => irPara(atual + 1)} className={`${seta} right-2`}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
      {varias && (
        <p className="mt-2 text-center text-sm text-gray-600">
          Imagem {atual + 1} de {midias.length}
        </p>
      )}
    </div>
  );
};

const CopiarLegenda: React.FC<{ texto: string }> = ({ texto }) => {
  const [estado, setEstado] = useState<'pronto' | 'copiado' | 'erro'>('pronto');
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado('copiado');
    } catch {
      setEstado('erro');
    }
    setTimeout(() => setEstado('pronto'), 2500);
  };
  return (
    <button
      type="button"
      onClick={copiar}
      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-brand-navy hover:bg-gray-50"
    >
      {estado === 'copiado' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      <span aria-live="polite">
        {estado === 'copiado' ? 'Legenda copiada' : estado === 'erro' ? 'Selecione o texto para copiar' : 'Copiar legenda'}
      </span>
    </button>
  );
};

const Detalhes: React.FC<{ post: Post; data: string }> = ({ post, data }) => {
  const perguntas = post.confirmar;
  const mensagem = perguntas
    ? `Sobre o post de ${diaMes(data)}, “${post.titulo}”:\n\n${perguntas.map((p) => `${p}\nResposta: `).join('\n')}`
    : `Sobre o post de ${diaMes(data)}, “${post.titulo}”: `;
  return (
    <div className="min-w-0 space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-gray-600">{post.formato}</span>
          <span className={`px-2.5 py-1 rounded-full text-sm font-semibold ${situacoes[post.situacao].selo}`}>
            {situacoes[post.situacao].texto}
          </span>
        </div>
        <h3 className="font-bold text-xl text-brand-navy">{post.titulo}</h3>
      </div>
      {perguntas && (
        <div className="rounded-xl bg-amber-50 p-4 text-amber-950">
          <p className="font-semibold">Marcelo, confirme antes de postar:</p>
          <ul className="mt-1 list-disc pl-5 space-y-1">
            {perguntas.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
      <p className="whitespace-pre-line break-words leading-relaxed text-gray-800">{post.legenda}</p>
      <div className="flex flex-wrap gap-2">
        <CopiarLegenda texto={post.legenda} />
        <a
          href={linkWhatsApp(mensagem)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-emerald-700 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          <MessageCircle className="w-4 h-4" />
          {perguntas ? 'Responder no WhatsApp' : 'Comentar no WhatsApp'}
        </a>
      </div>
    </div>
  );
};

const CartaoDia: React.FC<{ dia: Dia; hoje: boolean }> = ({ dia, hoje }) => (
  <section id={`dia-${dia.data}`} className="scroll-mt-28 rounded-3xl bg-white border border-gray-200 p-4 sm:p-6">
    <h2 className="mb-4 font-extrabold text-2xl text-brand-navy-dark">
      <span className="inline-block first-letter:uppercase">{semana(dia.data, 'long')}</span>, {diaMes(dia.data)}
      {hoje && <span className="ml-2 align-middle px-2.5 py-1 rounded-full bg-brand-navy text-white text-sm font-semibold">Hoje</span>}
    </h2>
    <div className="grid gap-6 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)_180px]">
      <div className="w-full max-w-[320px] mx-auto md:mx-0">
        <Galeria midias={dia.post.midias} titulo={dia.post.titulo} />
      </div>
      <Detalhes post={dia.post} data={dia.data} />
      <div className="md:col-span-2 lg:col-span-1">
        <h3 className="mb-2 font-bold text-brand-navy">{dia.stories.length > 1 ? 'Stories do dia, em ordem' : 'Story do dia'}</h3>
        <div className="grid grid-cols-2 gap-4 max-w-[376px] lg:grid-cols-1">
          {dia.stories.map((story) => (
            <div key={story.titulo} className={story.arquivo ? 'flex flex-col justify-between' : 'col-span-full'}>
              <p className="mb-2 text-gray-700">{story.titulo}</p>
              {story.arquivo && (
                <img
                  src={MIDIA + story.arquivo}
                  alt={`Story: ${story.titulo}`}
                  loading="lazy"
                  className="w-full max-w-[180px] aspect-[9/16] object-cover rounded-2xl"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
    {dia.reserva && (
      <details className="mt-6 rounded-2xl bg-brand-bg p-4">
        <summary className="cursor-pointer min-h-[44px] flex items-center font-semibold text-brand-navy">
          {dia.post.situacao === 'gravar'
            ? 'Ver o reserva, caso o vídeo não fique pronto a tempo'
            : 'Ver o reserva, caso a confirmação não chegue a tempo'}
        </summary>
        <div className="mt-4 grid gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
          <div className="w-full max-w-[300px] mx-auto md:mx-0">
            <Galeria midias={dia.reserva.midias} titulo={dia.reserva.titulo} />
          </div>
          <Detalhes post={dia.reserva} data={dia.data} />
        </div>
      </details>
    )}
  </section>
);

export const Planejamento: React.FC = () => {
  const hoje = hojeIso();
  const faltam = dias.filter((d) => d.post.situacao === 'confirmar').length;
  const ultimo = dias[dias.length - 1].data;

  return (
    <div className="min-h-screen bg-brand-bg text-base text-brand-text">
      <header className="bg-brand-navy-dark text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <p className="font-montserrat font-bold text-brand-gold">Marcelo Hospedagem</p>
          <h1 className="mt-1 font-extrabold text-3xl sm:text-4xl">Planejamento de posts</h1>
          <p className="mt-3 max-w-2xl text-blue-100 leading-relaxed">
            Posts e stories de cada dia no Instagram, de {diaMes(dias[0].data)} a {diaMes(ultimo)}.{' '}
            {faltam > 0 &&
              `${faltam === 1 ? 'Um post espera' : `${faltam} posts esperam`} a confirmação do Marcelo.`}
          </p>
        </div>
      </header>

      <nav aria-label="Dias" className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {dias.map((d) => (
            <a
              key={d.data}
              href={`#dia-${d.data}`}
              className={`relative shrink-0 min-w-[52px] rounded-xl px-2 py-1.5 text-center ${
                d.data === hoje ? 'bg-brand-navy text-white' : 'text-brand-navy hover:bg-gray-100'
              }`}
            >
              <span className="block text-sm capitalize">{semana(d.data, 'short')}</span>
              <span className="block font-montserrat font-bold text-lg leading-tight">{paraData(d.data).getDate()}</span>
              <span className={`mx-auto mt-0.5 block w-2 h-2 rounded-full ${situacoes[d.post.situacao].ponto}`} />
              <span className="sr-only">{situacoes[d.post.situacao].texto}</span>
            </a>
          ))}
          <a href="#gravar" className="shrink-0 ml-1 px-3 rounded-xl flex items-center font-semibold text-brand-navy hover:bg-gray-100">
            Vídeos para gravar
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {dias.map((d) => (
          <CartaoDia key={d.data} dia={d} hoje={d.data === hoje} />
        ))}

        <section id="gravar" className="scroll-mt-28 pt-6">
          <h2 className="font-extrabold text-2xl text-brand-navy-dark">Vídeos para o Marcelo gravar</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
            Grave com o celular em pé, de dia, com a casa arrumada e as luzes acesas. Faça de 15 a 30 segundos e comece
            pela melhor imagem. Não mostre o número da casa, placas de carro nem a tela das câmeras.
          </p>
          <div className="mt-5 rounded-2xl bg-white border border-gray-200 p-5">
            <h3 className="font-bold text-xl text-brand-navy">
              Dia de gravação: {semana(diaDeGravacao.data, 'long')}, {diaMes(diaDeGravacao.data)}
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed">{diaDeGravacao.orientacao}</p>
            <ol className="mt-3 max-w-2xl list-decimal pl-5 space-y-1.5 leading-relaxed">
              {diaDeGravacao.cenas.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>
            <p className="mt-3 max-w-2xl font-semibold text-brand-navy">{diaDeGravacao.lembrete}</p>
          </div>
          <h3 className="mt-8 font-bold text-xl text-brand-navy">Roteiros</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {videosParaGravar.map((v) => (
              <article key={v.titulo} className="rounded-2xl bg-white border border-gray-200 p-5">
                <h4 className="flex items-center gap-2 font-bold text-lg text-brand-navy">
                  <Video className="w-5 h-5 shrink-0" />
                  {v.titulo}
                </h4>
                <ol className="mt-3 list-decimal pl-5 space-y-1.5 leading-relaxed">
                  {v.cenas.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
                {v.aviso && <p className="mt-3 font-semibold text-amber-900">{v.aviso}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="pt-6 pb-8">
          <h2 className="font-extrabold text-2xl text-brand-navy-dark">Próximas datas para divulgar</h2>
          <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
            {proximasDatas.map((p) => (
              <li key={p.quando} className="py-3 sm:flex sm:gap-6">
                <span className="block sm:w-56 font-semibold text-brand-navy">{p.quando}</span>
                <span>{p.oQue}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};
