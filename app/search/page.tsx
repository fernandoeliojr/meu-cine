'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchSearch } from '../../lib/auth';

/** Mostra no máximo 5 números de página centrados na atual + "…" se houver mais */
function pageNumbers(current: number, total: number): (number | string)[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.min(Math.max(1, current - 2), total - 4);
  const out: (number | string)[] = Array.from({ length: 5 }, (_, i) => start + i);
  if (start + 4 < total) out.push('…');
  return out;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    if (!query) return;
    setLoading(true);
    const data = await fetchSearch(query, page);
    setItems(data.items);
    setTotalPages(data.totalPages);
    setLoading(false);
  }, [query, page]);

  useEffect(() => { load(); }, [load]);

  if (!query) return <p className="text-gray-500 pt-32 px-4">Por favor, digite um termo de busca.</p>;

  return (
    <div className="pt-32 px-4 max-w-7xl mx-auto min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">Resultados para: "{query}"</h1>
      {loading ? (
        <p className="text-gray-500">Carregando...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-500">Nenhum resultado encontrado.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {items.map(item => (
              <Link key={`${item.type}-${item.id}`} href={`/detail?type=${item.type}&id=${item.id}`} className="card block">
                <img src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} alt={item.title} loading="lazy" className="rounded" />
                <p className="text-sm mt-2 truncate">{item.title}</p>
              </Link>
            ))}
          </div>
          {totalPages > 1 && (
            <nav className="flex items-center justify-end gap-2 mt-8 pb-8" aria-label="Paginação">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 rounded border border-white/10 text-sm hover:bg-white/10 disabled:opacity-30">
                ←
              </button>
              {pageNumbers(page, totalPages).map((n, i) =>
                n === '…' ? (
                  <span key={`dots-${i}`} className="px-1 text-gray-500">…</span>
                ) : (
                  <button key={n} onClick={() => { setPage(Number(n)); window.scrollTo({ top: 0 }); }}
                    className={n === page
                      ? 'w-8 h-8 rounded text-sm font-bold bg-[#e50914] text-white'
                      : 'w-8 h-8 rounded text-sm border border-white/10 hover:bg-white/10'}>
                    {n}
                  </button>
                ),
              )}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 rounded border border-white/10 text-sm hover:bg-white/10 disabled:opacity-30">
                →
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="pt-32 px-4 text-white">Carregando busca...</div>}><SearchResults /></Suspense>;
}