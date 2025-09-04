'use client';
import { FC, useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './TripSuggestions.module.css';

interface TripSuggestionProps {
  region: string;
  season: string;
  size: string;
  duration: string;
}

interface Trip {
  _id: string;
  tripName: string;
  duration: string;
  groupSize: string;
  direction: string;
  reason: string;
  price: string;
  photos: string[];
}

const TripSuggestion: FC<TripSuggestionProps> = ({ region, season, size, duration }) => {
  const [suggestions, setSuggestions] = useState<Trip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/trips/search?region=${region}&season=${season}&size=${size}&duration=${duration}`
        );
        const data = await res.json();
        console.log('Trip data:', data);
        setSuggestions(data);
      } catch (err) {
        console.error('Error fetching trips:', err);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [region, season, size, duration]);

  if (loading) return <p>Loading suggestions...</p>;
  if (!Array.isArray(suggestions) || suggestions.length === 0) return <p>No matching trips found.</p>;

  return (
    <div className={styles.headerr}>
      <h2>Your Suggested Trips</h2>
      <p>{`Based on your choices: Region: ${region}, Season: ${season}, Group Size: ${size}, Duration: ${duration}`}</p>

      <div className={styles['trip-list']}>
        {suggestions.map((trip) => (
          <div key={trip._id} className={styles['trip-card']}>
            <h3>{trip.tripName}</h3>
            <p>
              Duration: {trip.duration} | Group Size: {trip.groupSize} | Price: {trip.price}
            </p>
            {trip.photos?.[0] && (
              <Image src={trip.photos[0]} alt={trip.tripName} width={500} height={300} />
            )}
            <a href={`/trips/${trip._id}`} className={styles['btn']}>
              Plan This Trip
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripSuggestion;
