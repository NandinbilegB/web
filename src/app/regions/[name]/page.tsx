import mongoose from 'mongoose';
import Destination from '../../models/Destinations';
import Image from 'next/image';
import styles from './RegionPage.module.css';

export default async function RegionPage({ params }: { params: { name: string } }) {
  const region = params.name;

  if (mongoose.connections[0].readyState === 0) {
    await mongoose.connect('mongodb://localhost:27017/travelnest');
  }

  const destinations = await Destination.find({ region: { $regex: new RegExp(`^${region}$`, 'i') } });

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{region} Region</h1>

      <div className={styles.layout}>
        {/* Зүүн талын зураг */}
        <div className={styles.imageWrapper}>
          <Image
            src={`/picture-source/${region.toLowerCase()}.png`}
            alt={`${region} region`}
            fill
            className={styles.image}
          />
        </div>

        {/* Баруун талын жагсаалт */}
        <div className={styles.provinceList}>
          {destinations.map((d: any) => (
            <div key={d._id} className={styles.provinceCard}>
              <div className={styles.cardImageWrapper}>
                <Image
                  src={d.image || '/placeholder.jpg'}
                  alt={d.name}
                  fill
                  className={styles.cardImage}
                />
              </div>
              <h2 className={styles.cardTitle}>{d.name}</h2>
              <p className={styles.cardDescription}>{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
