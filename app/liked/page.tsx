'use client';
import { useState, useEffect } from 'react';
import { getLikedItems, fetchDetail, getCurrentUser } from '../../lib/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const PAGE_SIZE = 24;

export default function LikedPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const router = useRouter();

  useEffect(() => {
    getCurrentUser().then(u => {
      if (!u) {
        router.push('/');
        return;
      }
      getLikedItems().then(async (list) => {
        const details = await Promise.all(list.map(async (item) => {
          const d = await fetchDetail(item.type, item.title_id);
          return d ? { ...d, type: item.type } : null;
        }));
        setItems(details.filter(Boolean));
        setLoading(false);
      }).catch(() => setLoading(false));
    });
  }, [router]);

  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const paginatedItems = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="relative min-h-screen text-white">
      {items.length > 0 && items[0].poster_path && (
        <img src={`https://image.tmdb.org/t/p/original${items[0].poster_path}`} className="fixed inset-0 w-full h-full object-cover opacity-15" alt="" />
      )}
      <div className="fixed inset-0 bg-[#0a0a0f]/80" />
      <div className="relative z-10 pt-32 px-4 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Gostei</h1>
        {loading ? (
          <p className="text-gray-500">Carregando...</p>
        ) : items.length === 0 ? (
          <p className="text-gray-500">Você ainda não tem Filmes/Séries que Gostou.</p>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4 justify-items-center">
              {paginatedItems.map(item => (
                <Link key={`${item.type}-${item.id}`} href={`/detail?type=${item.type}&id=${item.id}`} className="card block">
                  {item.poster_path ? (
                    <img src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} alt={item.title || item.name} loading="lazy" className="w-full h-auto rounded" />
                  ) : (
                    <div className="w-full aspect-[2/3] bg-white/5 rounded flex items-center justify-center text-sm text-gray-400 p-2 text-center">
                      {item.title || item.name}
                    </div>
                  )}
                  <div className="card-meta">
                    <p className="card-title">{item.title || item.name}</p>
                  </div>
                </Link>
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="flex items-center justify-center gap-2 mt-8 mb-4">
                <button onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0 }); }} disabled={page === 1}
                  className="px-3 py-1.5 rounded border border-white/10 text-sm hover:bg-white/10 disabled:opacity-30">
                  Anterior
                </button>
                <span className="text-sm">Página {page} de {totalPages}</span>
                <button onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0 }); }} disabled={page === totalPages}
                  className="px-3 py-1.5 rounded border border-white/10 text-sm hover:bg-white/10 disabled:opacity-30">
                  Próxima
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
