'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

interface Trip {
  _id: string;
  tripName: string;
  price?: string;
  duration?: string;
  photos?: string[];
}

export default function CompanyMyTrips() {
  const router = useRouter();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editForm, setEditForm] = useState({ tripName: '', price: '', duration: '' });

  useEffect(() => {
    const companyId = localStorage.getItem('companyId');
    if (!companyId) {
      router.push('/login');
      return;
    }

    axios
      .get<Trip[]>(`/api/trips/company/${companyId}`)
      .then((res) => setTrips(res.data))
      .catch(() => alert('Аялалуудыг авахад алдаа гарлаа'))
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    if (selectedTrip) {
      setEditForm({
        tripName: selectedTrip.tripName,
        price: selectedTrip.price || '',
        duration: selectedTrip.duration || '',
      });
    }
  }, [selectedTrip]);

  const handleSave = async () => {
    if (!selectedTrip) return;
    try {
      await axios.put(`/api/trips/${selectedTrip._id}`, editForm);
      alert('Амжилттай шинэчлэгдлээ');
      setShowModal(false);
      // Optionally re-fetch trips:
      setTrips((prev) =>
        prev.map((trip) =>
          trip._id === selectedTrip._id ? { ...trip, ...editForm } : trip
        )
      );
    } catch (err) {
      alert('Шинэчлэхэд алдаа гарлаа');
    }
  };

  if (loading) {
    return <p style={{ padding: '20px' }}>Ачааллаж байна...</p>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '250px',
          backgroundColor: '#002D5B',
          color: 'white',
          padding: '20px',
        }}
      >
        <h3>Hello Company</h3>
        <nav
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginTop: '20px',
          }}
        >
          <button style={navBtnStyle} onClick={() => router.push('/company-info')}>
            My company info
          </button>
          <button style={navBtnStyle} onClick={() => router.push('/company-add-itinerary')}>
            Add trip
          </button>
          <button style={navBtnStyle} onClick={() => router.push('/company-approved-requests')}>
            Approved orders
          </button>
          <button style={navBtnStyle} onClick={() => router.push('/company-my-trips')}>
            My trips
          </button>
          <button style={navBtnStyle} onClick={() => router.push('/company-traveler-requests')}>
            Traveler requests
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: '40px', backgroundColor: '#F5F5F5' }}>
        <h2>My Trips</h2>

        {trips.length === 0 ? (
          <p>Та аялал үүсгээгүй байна.</p>
        ) : (
          <div style={gridStyle}>
            {trips.map((trip) => (
              <div key={trip._id} style={cardStyle}>
                <img
                  src={
                    trip.photos && trip.photos.length > 0
                      ? trip.photos[0]
                      : localStorage.getItem('companyImage') || '/images/default-trip.jpg'
                  }
                  alt={trip.tripName}
                  style={imgStyle}
                />
                <h3>{trip.tripName}</h3>
                {trip.duration && <p>Duration: {trip.duration}</p>}
                {trip.price && <p>Price: {trip.price}</p>}

                <button
                  style={buttonStyle}
                  onClick={() => {
                    setSelectedTrip(trip);
                    setShowModal(true);
                  }}
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '30px' }}>
          <button
            style={{ ...buttonStyle, backgroundColor: '#002D5B', color: 'white' }}
            onClick={() => router.push('/company-add-itinerary')}
          >
            Add New Trip
          </button>
        </div>

        {/* Modal */}
        {showModal && (
          <div style={modalStyle}>
            <h3>Edit Trip</h3>
            <input
              type="text"
              placeholder="Trip Name"
              value={editForm.tripName}
              onChange={(e) => setEditForm({ ...editForm, tripName: e.target.value })}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Price"
              value={editForm.price}
              onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Duration"
              value={editForm.duration}
              onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
              style={inputStyle}
            />
            <div style={{ marginTop: '10px' }}>
              <button onClick={handleSave} style={buttonStyle}>
                Save
              </button>
              <button onClick={() => setShowModal(false)} style={{ marginLeft: '10px' }}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ===== STYLES =====

const navBtnStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  color: '#002D5B',
  border: 'none',
  padding: '10px',
  borderRadius: '20px',
  textAlign: 'left',
  cursor: 'pointer',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  gap: '20px',
  marginTop: '20px',
};

const cardStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  borderRadius: '10px',
  boxShadow: '0 0 5px rgba(0,0,0,0.1)',
  padding: '15px',
  textAlign: 'center',
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  height: '150px',
  borderRadius: '20px',
  objectFit: 'cover',
};

const buttonStyle: React.CSSProperties = {
  marginTop: '10px',
  padding: '10px 20px',
  backgroundColor: '#eee',
  borderRadius: '20px',
  border: 'none',
  cursor: 'pointer',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px',
  marginTop: '10px',
  border: '1px solid #ccc',
  borderRadius: '8px',
};

const modalStyle: React.CSSProperties = {
  position: 'fixed',
  top: '30%',
  left: '50%',
  transform: 'translate(-50%, -30%)',
  background: 'white',
  padding: '30px',
  borderRadius: '10px',
  boxShadow: '0 0 10px rgba(0,0,0,0.2)',
  zIndex: 1000,
};
