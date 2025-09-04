'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const provinces = [
  'Arkhangai', 'Bayankhongor', 'Bayanmunkh', 'Bulgan', 'Govi-altai',
  'Govi-sumber', 'Darkhan', 'Dornod', 'Dornogovi', 'Dundgovi',
  'Uvurkhangai', 'Orkhon', 'Sukhbaatar', 'Selenge', 'Tuv',
  'Uvs', 'Khovd', 'Khuvsgul', 'Khentii', 'Zavkhan', 'Umunogovi'
];

export default function SearchResultsRedirectPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (!searchParams) return; // ⚠️ Шалгалт

    const query = searchParams.get('query');

    if (!query) {
      alert('No destination provided.');
      router.push('/');
      return;
    }

    const slug = query?.trim()?.toLowerCase()?.replace(/\s+/g, '-');

    if (provinces.includes(slug)) {
      router.replace(`/destinations/${slug}`);
    } else {
      alert('Destination not found!');
      router.push('/');
    }
  }, [searchParams, router]);

  return <p className="text-center mt-10 text-lg text-gray-300">Redirecting...</p>;
}
