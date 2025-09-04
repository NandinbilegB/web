'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import DestinationSelector from './DestinationSelector'; 

export default function CompanyAddItinerary() {
  const router = useRouter();
  const [form, setForm] = useState({
    tripName: '',
    groupSize: '',
    duration: '',
    direction: '',
    reason: '',
    price: '',
    province: '',
    destinations: [] as string[],
    url: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async () => {
    const companyId = localStorage.getItem('companyId');
    if (!companyId) {
      alert('Company ID not found');
      return;
    }

    try {
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          companyId,
          photos: [], // зураг байхгүй үед компанийн зураг ашиглана
        }),
      });

      if (!res.ok) throw new Error('Failed to create trip');
      alert('Trip created successfully!');
      router.push('/company-my-trips');
    } catch (err) {
      console.error(err);
      alert('Error creating trip');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#002D5B', color: 'white', padding: '20px' }}>
        <h3>Hello Company</h3>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          <button style={navBtnStyle} onClick={() => router.push('/company-info')}>My company info</button>
          <button style={navBtnStyle} onClick={() => router.push('/company-add-itinerary')}>Add trip</button>
          <button style={navBtnStyle} onClick={() => router.push('/company-approved-requests')}>Approved offers</button>
          <button style={navBtnStyle} onClick={() => router.push('/company-my-trips')}>My trips</button>
          <button style={navBtnStyle} onClick={() => router.push('/company-travel-requests')}>Travel Requests</button>
        </nav>
      </aside>

      {/* Form */}
      <main style={{ flex: 1, padding: '40px', backgroundColor: '#F5F5F5' }}>
        <h2>Create New Trip</h2>

        <label>Trip Name</label>
        <input name="tripName" value={form.tripName} onChange={handleChange} style={inputStyle} />

        <label>Group Size</label>
<select name="groupSize" value={form.groupSize} onChange={handleChange} style={inputStyle}>
  <option value="">-- Select Group Size --</option>
  <option value="Solo">Solo</option>
  <option value="2-4 Friends">2-4 Friends</option>
  <option value="Family">Family</option>
  <option value="Large Group">Large Group</option>
</select>

<label>Duration</label>
<select name="duration" value={form.duration} onChange={handleChange} style={inputStyle}>
  <option value="">-- Select Duration --</option>
  <option value="1 week">1 week</option>
  <option value="2 weeks">2 weeks</option>
  <option value="3 weeks">3 weeks</option>
  <option value="1 month">1 month</option>
</select>

<label>Direction</label>
<select name="direction" value={form.direction} onChange={handleChange} style={inputStyle}>
  <option value="">-- Select Direction --</option>
  <option value="North">North</option>
  <option value="South">South</option>
  <option value="East">East</option>
  <option value="West">West</option>
</select>

<label>Reason</label>
<select name="reason" value={form.reason} onChange={handleChange} style={inputStyle}>
  <option value="">-- Select Reason --</option>
  <option value="Relax">Relax</option>
  <option value="Adventure">Adventure</option>
  <option value="Photography">Photography</option>
  <option value="Culture">Culture</option>
</select>

        <label>Price</label>
        <input name="price" value={form.price} onChange={handleChange} style={inputStyle} />

        <label>Province</label>
        <input name="province" value={form.province} onChange={handleChange} style={inputStyle} />

        <label>Website URL</label>
        <input name="url" value={form.url} onChange={handleChange} style={inputStyle} />

        <label>Destinations</label>
        <DestinationSelector onSelectionChange={(ids) => setForm({ ...form, destinations: ids })} />

        <button onClick={handleSubmit} style={buttonStyle}>Save changes</button>
      </main>
    </div>
  );
}

const navBtnStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  color: '#002D5B',
  border: 'none',
  padding: '10px',
  borderRadius: '20px',
  textAlign: 'left',
  cursor: 'pointer',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px',
  marginTop: '5px',
  marginBottom: '15px',
  border: '1px solid #ccc',
  borderRadius: '20px',
};

const buttonStyle: React.CSSProperties = {
  marginTop: '20px',
  padding: '10px 20px',
  backgroundColor: '#002D5B',
  color: '#fff',
  borderRadius: '20px',
  border: 'none',
  cursor: 'pointer',
};
