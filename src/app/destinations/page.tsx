'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './DestinationList.css'

export default function DestinationListPage() {
  const [destinations, setDestinations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/destinations')
      .then(res => res.json())
      .then(data => setDestinations(data))
      .catch(err => console.error('Error fetching destinations:', err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p style={{ color: 'white', textAlign: 'center', marginTop: '30px' }}>Loading...</p>

  return (
    <div className="destination-container">
      <h1 className="destination-title">Destinations</h1>

      <div className="destination-grid">
        {destinations.map((destination) => (
          <Link key={destination._id} href={`/destinations/${destination.name.toLowerCase()}`}>
            <div className="destination-card">
              <div className="destination-image-container">
                <Image
                  src={destination.image || '/placeholder.jpg'}
                  alt={destination.name}
                  fill
                  className="destination-image"
                />
                <div className="destination-overlay">
                  <h2>{destination.name}</h2>
                </div>
              </div>
              <div className="destination-description">
                {destination.description}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
