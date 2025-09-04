'use client';

import { useState } from 'react';

type Props = {
  tripId: string;
  companyId: string;
};

export default function TripActions({ tripId, companyId }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState('');

  const handleOrder = async () => {
    const userId = localStorage.getItem('userId'); // or however you're tracking the user

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tripId,
        companyId,
        userId,
        phone,
        additionalInfo: '',
      }),
    });

    if (res.ok) {
      alert('Order sent!');
      setShowModal(false);
      setPhone('');
    } else {
      alert('Failed to send order.');
    }
  };

  return (
    <div className="trip-actions">
      <button className="back-button" onClick={() => history.back()}>
        Go back
      </button>
      <button className="order-button" onClick={() => setShowModal(true)}>
        Order
      </button>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Enter your phone number</h3>
            <input
              type="tel"
              placeholder="e.g. 99119911"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <div className="modal-buttons">
              <button onClick={() => setShowModal(false)}>Cancel</button>
              <button onClick={handleOrder}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
