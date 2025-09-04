'use client';

import Image from 'next/image';
import Link from 'next/link';
import './MustSee.css';

const mustSeeSpots = [
  {
    name: 'Orkhon Valley',
    image: '/picture-source/uvurkhangai.jpg',
    description: 'UNESCO heritage valley with rivers and historical ruins.',
    link: '/spots/orkhon-valley',
  },
  {
    name: 'Khongor Sand Dunes',
    image: '/picture-source/umnu-govi.jpg',
    description: 'Huge dunes of Gobi desert — the singing sands.',
    link: '/spots/khongor-sand-dunes',
  },
  {
    name: 'Lake Khuvsgul',
    image: '/picture-source/khuvsgul.webp',
    description: 'The Blue Pearl of Mongolia.',
    link: '/spots/lake-khuvsgul',
  },
  {
    name: 'Amarbaysgalant Monastery',
    image: '/picture-source/amar.webp',
    description: 'A beautiful and spiritual Buddhist monastery in the north.',
    link: '/spots/amarbayasgalant',
  },
  {
    name: 'Altai Tavan Bogd',
    image: '/picture-source/altai.webp',
    description: 'Towering snow-capped peaks in the far west.',
    link: '/spots/altai',
  },
];

export default function MustSeePage() {
  return (
    <div className="mustsee-container">
      <h1 className="mustsee-title">Must-See Spots in Mongolia</h1>
      <p className="mustsee-subtitle">A suggested route through the most iconic destinations</p>

      <div className="mustsee-route">
        {mustSeeSpots.map((spot, index) => (
          <div key={spot.name} className="spot-with-arrow">
            <Link href={spot.link} className="mustsee-card">
              <Image src={spot.image} alt={spot.name} width={350} height={220} />
              <div className="mustsee-content">
                <h3>{spot.name}</h3>
                <p>{spot.description}</p>
              </div>
            </Link>
            {index < mustSeeSpots.length - 1 && (
              <div className="arrow">→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
