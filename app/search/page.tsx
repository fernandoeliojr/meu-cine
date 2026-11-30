'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchSearch } from '../../lib/auth';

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
              <Link key={`${item.type}-${item.id}`} href={`/${item.type}/${item.id}`} className="card block">
                <img src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} alt={item.title} loading="lazy" className="rounded" />
                <p className="text-sm mt-2 truncate">{item.title}</p>
              </Link>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex gap-2 justify-center mt-8 pb-8">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 bg-white/10 rounded disabled:opacity-50">Anterior</button>
              <span className="flex items-center">Página {page} de {totalPages}</span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 bg-white/10 rounded disabled:opacity-50">Próxima</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="pt-32 px-4 text-white">Carregando busca...</div>}><SearchResults /></Suspense>;
}