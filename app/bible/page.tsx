'use client';

import React, { useState, useEffect } from 'react';

interface Verse {
  id: string;
  reference: string;
  text: string;
}

export default function BibleScreen() {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/versiculos-rvr1961.json')
      .then(res => res.json())
      .then(data => {
        setVerses(data.versiculos);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center text-white">Carregando...</div>;

  return (
    <div className="p-4 max-w-2xl mx-auto text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Bíblia</h2>
      <div className="space-y-3">
        {verses.map((v) => (
          <div key={v.id} className="border border-white/10 rounded-lg p-4 bg-white/5">
            <h3 className="font-semibold mb-1">{v.reference}</h3>
            <p className="text-gray-300">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}