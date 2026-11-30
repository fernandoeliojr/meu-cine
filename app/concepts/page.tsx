'use client';
import { useState } from 'react';

const ConceptSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
  <section className="mb-20 border-t border-white/20 pt-10">
    <h2 className="text-3xl font-black mb-2">{title}</h2>
    <p className="text-white/60 mb-8 max-w-2xl">{description}</p>
    <div className="bg-black/20 p-4 rounded-xl">{children}</div>
  </section>
);

export default function ConceptPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8 pt-24">
      <h1 className="text-5xl font-black mb-12">Conceitos Visuais: Página Inicial</h1>

      {/* Conceito 1 */}
      <ConceptSection title="1. Cinematográfico Imersivo" description="Foco total no visual. Posters ocupam quase todo o espaço, com interações sutis e minimalismo extremo.">
        <div className="grid grid-cols-4 gap-2">
            {[1,2,3,4].map(i => <div key={i} className="aspect-[2/3] bg-white/10 rounded-sm"></div>)}
        </div>
      </ConceptSection>

      {/* Conceito 2 */}
      <ConceptSection title="2. Editorial Moderno" description="Tipografia serifada e espaçamentos generosos. Foco na curadoria e leitura das informações.">
        <div className="space-y-6">
            <h3 className="text-4xl font-serif">Lançamentos da Semana</h3>
            <div className="grid grid-cols-3 gap-6">
                {[1,2,3].map(i => <div key={i} className="space-y-2"><div className="aspect-[2/3] bg-white/10"></div><p className="font-serif">Título do Filme {i}</p></div>)}
            </div>
        </div>
      </ConceptSection>

      {/* Conceito 3 */}
      <ConceptSection title="3. Minimalista Funcional" description="Foco em ação. Botões claros, alto contraste, layout direto para quem quer encontrar e assistir rápido.">
        <div className="space-y-4">
            <button className="bg-[#e50914] px-6 py-2 rounded font-bold">Assistir Agora</button>
            <div className="flex gap-4 overflow-x-auto">
                {[1,2,3,4,5].map(i => <div key={i} className="min-w-[150px] aspect-[2/3] bg-white/10 rounded-md"></div>)}
            </div>
        </div>
      </ConceptSection>
    </div>
  );
}
