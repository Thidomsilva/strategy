
"use client";

// This page is deprecated. The content was moved to the "Estratégia" page under the "Análise SWOT" tab.
// This file can be removed.
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SwotPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/objetivos');
  }, [router]);

  return (
    <div className="flex h-full w-full items-center justify-center">
      <p>Redirecionando para a página de Estratégia...</p>
    </div>
  );
}
