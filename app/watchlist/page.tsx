'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser, getWatchlist, removeFromWatchlist } from '../../lib/auth';

export default function Watchlist() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getCurrentUser().then(u => {
      if (!u) {
        router.push('/');
        return;
      }
      getWatchlist().then(list => { setItems(list); setLoading(false); }).catch(() => setLoading(false));
    });
  }, [router]);

  const handleRemove = async (titleId: number) => {
    await removeFromWatchlist(titleId);
    setItems(prev => prev.filter(i => Number(i.title_id) !== titleId));
  }

  return (
    <div className="relative min-h-screen text-white">
      {items.length > 0 && items[0].poster_path && (
        <img src={`https://image.tmdb.org/t/p/original${items[0].poster_path}`} className="fixed inset-0 w-full h-full object-cover opacity-15" alt="" />
      )}
      <div className="fixed inset-0 bg-[#0a0a0f]/80" />
      <div className="relative z-10 pt-32 px-4 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Assistir depois</h1>
        {loading ? (
          <p className="text-gray-500">Carregando...</p>
        ) : items.length === 0 ? (
          <p className="text-gray-500">Sua lista de &quot;Assistir depois&quot; está vazia.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4 justify-items-center">
            {items.map((item: any) => (
              <div key={item.title_id} className="card relative group">
                <Link href={`/detail?type=${item.type}&id=${item.title_id}`} className="block">
                {item.poster_path ? (
                  <img src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} alt={item.title} className="w-full h-auto rounded" />
                ) : (
                  <div className="w-full aspect-[2/3] bg-white/5 rounded flex items-center justify-center text-sm text-gray-400 p-2 text-center">
                    {item.title}
                  </div>
                )}
                </Link>
                <div className="card-meta">
                  <p className="card-title">{item.title}</p>
                </div>
                <button onClick={() => handleRemove(item.title_id)}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#e50914] text-white text-xs hover:bg-red-700">✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
