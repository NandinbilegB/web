'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './DestinationSearch.module.css';

const DestinationSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formattedQuery = query.trim().toLowerCase();

    const allowedDestinations = [
      'arkhangai',
      'bayankhongor',
      'bayanmunkh',
      'bulgan',
      'govi-altai',
      'govisumber',
      'darkhan',
      'dornod',
      'dornogovi',
      'dundgovi',
      'uvurkhangai',
      'orkhon',
      'sukhbaatar',
      'selenge',
      'tuv',
      'uvs',
      'khovd',
      'khuvsgul',
      'khentii',
      'zavkhan',
      'umunogovi'
    ];
    

    if (allowedDestinations.includes(formattedQuery)) {
      router.push(`/destinations/${formattedQuery}`);
    } else {
      alert('Destination not found!');
    }
  };

  return (
    <div className={styles.fifthline}>
      <h2>Find your destination</h2>

      <section className={styles.section}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="query"
            placeholder="Where do you want to go?"
            required
            aria-label="Search for a destination"
            className={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className={styles.button}>
            Discover
          </button>
        </form>
      </section>

      <Link href="/login" className={styles['button-2']}>
        Create your own itinerary
      </Link>
    </div>
  );
};

export default DestinationSearch;
