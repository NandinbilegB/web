'use client';

import Image from 'next/image';
import './BucketList.css';

const bucketListActivities = [
  {
    title: 'Ride a Camel in the Gobi Desert',
    description: 'Experience the vastness of Mongolia’s Gobi Desert on camelback.',
    image: '/picture-source/camel.webp',
  },
  {
    title: 'Sleep in a Traditional Ger',
    description: 'Spend the night in a nomadic yurt under the stars.',
    image: '/picture-source/ger.webp',
  },
  {
    title: 'Celebrate Naadam Festival',
    description: 'Witness Mongolia’s biggest national event with wrestling, archery and horse racing.',
    image: '/picture-source/naadam.webp',
  },
  {
    title: 'Go Horseback Riding on the Steppe',
    description: 'Ride freely across the endless Mongolian grasslands like a real nomad.',
    image: '/picture-source/horse.webp',
  },
  {
    title: 'Try Traditional Khorkhog',
    description: 'Taste fire-cooked meat with hot stones inside a sealed pot — a true Mongolian treat.',
    image: '/picture-source/khorkhog.webp',
  },
  {
    title: 'Visit Eagle Hunters in Bayan-Ölgii',
    description: 'Meet Kazakh eagle hunters and learn their ancient hunting traditions.',
    image: '/picture-source/eagle.webp',
  },
];

export default function BucketListPage() {
  return (
    <div className="bucketlist-container">
      <h1 className="bucketlist-title">Bucket List: Things to Do in Mongolia</h1>
      <p className="bucketlist-subtitle">Unforgettable experiences for your adventure of a lifetime</p>

      <div className="bucketlist-grid">
        {bucketListActivities.map((item) => (
          <div className="bucketlist-card" key={item.title}>
            <Image src={item.image} alt={item.title} width={400} height={250} />
            <div className="bucketlist-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
