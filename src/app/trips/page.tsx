'use client';

import { useEffect, useState } from 'react';
import TripsGrid from './TripsGrid';

type Trip = {
  _id: string;
  tripName: string;
  photos: string[];
};

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const fetchTrips = async () => {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
      try {
        const res = await fetch(`${baseUrl}/api/trips`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          setTrips(data);
        }
      } catch (err) {
        console.error('Failed to fetch trips:', err);
      }
    };

    fetchTrips();
  }, []);

  return (
    <main>
      <h1 className="title">All Trips</h1>
      <TripsGrid trips={trips} />
    </main>
  );
}
