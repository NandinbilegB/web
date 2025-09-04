'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import './DestinationPage.css';
import Link from 'next/link';

export default function DestinationPage() {
  const [destination, setDestination] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const name = params?.name;

  useEffect(() => {
    if (!name) return;

    fetch(`/api/destinations/${name}`)
      .then((res) => res.json())
      .then((data) => {
        setDestination(data);
      })
      .catch((err) => console.error('Failed to fetch destination', err))
      .finally(() => setLoading(false));
  }, [name]);

  // 🟪 Related destinations fetch
  useEffect(() => {
    if (!destination?.region || !destination?.name) return;

    fetch(`/api/destinations/related?region=${destination.region}&exclude=${destination.name}`)
      .then((res) => res.json())
      .then((data) => setRelated(data))
      .catch((err) => console.error('Failed to fetch related destinations', err));
  }, [destination]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!destination) return <p className="text-center mt-10 text-red-500">Destination not found</p>;

  return (
    <div className="destination-container">
  <h1 className="destination-title">{destination.name}</h1>

  <div className="destination-main">
    <div className="destination-image-wrapper">
      <Image
        src={destination.image || '/placeholder.jpg'}
        alt={destination.name}
        fill
        className="object-cover"
      />
    </div>

    <div className="destination-info">
      <p><strong>Region:</strong> {destination.region}</p>

      {destination.visits?.length > 0 && (
        <div>
          <p className="destination-section-title">Visits:</p>
          <ul style={{ paddingLeft: '20px' }}>
            {destination.visits.map((place: string, index: number) => (
              <li key={index}>{place}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <p className="destination-section-title">Description:</p>
        <p className="destination-description-box">
          {destination.description}
        </p>
      </div>
    </div>
  </div>

  {related.length > 0 && (
    <div style={{ marginTop: '80px' }}>
      <h2 className="destination-section-title">
        Other destinations in {destination.region} region
      </h2>
      <div className="related-grid">
        {related.map((item, index) => (
          <Link key={index} href={`/destinations/${item.name.toLowerCase()}`}>
            <div className="related-card">
              <div className="related-image">
                <Image
                  src={item.image || '/placeholder.jpg'}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="related-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )}
</div>

  );
}
