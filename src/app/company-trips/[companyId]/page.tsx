'use client' // 🚨 маш чухал — хамгийн дээр нь байрлуулах

import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../companies/Companies.css'

type Trip = {
  _id: string
  tripName: string
  description?: string
  image?: string
  duration?: string
  price?: string
}
const fallbackImages = [
    '/picture-source/fallback1.jpg',
    '/picture-source/fallback2.jpg',
    '/picture-source/fallback3.jpg',
    '/picture-source/fallback4.jpg',
  ]
  
function getRandomImage() {
    const index = Math.floor(Math.random() * fallbackImages.length)
    return fallbackImages[index]
  }
  

export default function CompanyTripsPage() {
  const params = useParams()
  const companyId = Array.isArray(params.companyId) ? params.companyId[0] : params.companyId
  const [trips, setTrips] = useState<Trip[]>([])

  useEffect(() => {
    if (!companyId) return

    axios
      .get(`/api/trips/company/${companyId}`)
      .then((res) => setTrips(res.data))
      .catch((err) => console.error('Error fetching trips:', err))
  }, [companyId])

  return (
    <div className="companies-container">
      <h2 className="companies-title">Trips by This Company</h2>
      <div className="companies-grid">
        {trips.length === 0 ? (
          <p>Аялал олдсонгүй</p>
        ) : (
          trips.map((trip) => (
            <div key={trip._id} className="company-card">
<img
  src={trip.image || getRandomImage()}
  alt={trip.tripName}
  className="company-image"
/>

              <h3 className="company-name">{trip.tripName}</h3>
              <p className="company-description">{trip.description}</p>
              <p className="company-contact">
                Duration: {trip.duration} | Price: {trip.price}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
