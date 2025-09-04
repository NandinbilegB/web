'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Offer = {
  companyId: string;
  companyName: string;
  price: string;
  phone: string;
  additionalInfo: string;
};

type RequestItem = {
  _id: string;
  destination: string[];
  destinationNames?: string[];
  startDate: string;
  status: string;
  offers?: Offer[];
};

export default function UserRequestsPage() {
  const router = useRouter();
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [showOfferBox, setShowOfferBox] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName');
    if (name) setUserName(name);

    const userId = localStorage.getItem('userId');
    if (!userId) return;

    fetch(`/api/requests/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch(() => alert('Хүсэлтүүдийг татахад алдаа гарлаа'));
  }, []);

  const handleApprove = async () => {
    if (!selectedRequest || !selectedOffer) return;

    try {
      const res = await fetch(`/api/requests/${selectedRequest._id}/approve`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId: selectedOffer.companyId }),
      });

      if (!res.ok) throw new Error('Failed to approve');

      alert('Offer approved');
      setShowOfferBox(false);
      setSelectedRequest(null);
      setSelectedOffer(null);

      // Refresh data
      const userId = localStorage.getItem('userId');
      const updated = await fetch(`/api/requests/user/${userId}`).then(res => res.json());
      setRequests(updated);
    } catch (err) {
      alert('Амжилтгүй боллоо');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#002D5B', color: 'white', padding: '20px' }}>
        <h3>Hello {userName || 'User Name'}</h3>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          <button style={navBtnStyle} onClick={() => router.push('/user-profile-info')}>My info</button>
          <button style={navBtnStyle} onClick={() => router.push('/user-requests')}>Uploaded requests</button>
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2>My requests</h2>
          <button
            onClick={() => router.push('/user-add-request')}
            style={addBtnStyle}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#084298')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#0a58ca')}
          >
            Add new request
          </button>
        </div>

        {requests.length === 0 ? (
          <p>No requests found</p>
        ) : (
          requests.map((req) => (
            <div key={req._id} style={requestCardStyle}>
              <p><strong>Destination:</strong> {req.destinationNames?.join(', ')}</p>
              <p><strong>Start Date:</strong> {req.startDate}</p>
              <p><strong>Status:</strong> {req.status}</p>

              {(req.offers?.length || 0) > 0 ? (
                req.offers!.map((offer, i) => (
                  <div key={i}>
                    <button
                      style={seeOfferBtnStyle}
                      onClick={() => {
                        setSelectedRequest(req);
                        setSelectedOffer(offer);
                        setShowOfferBox(true);
                      }}
                    >
                      See offer
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ color: 'gray' }}>No offers yet</p>
              )}
            </div>
          ))
        )}

        {/* Offer box */}
        {showOfferBox && selectedOffer && (
          <div style={offerBoxStyle}>
            <h3>Offer</h3>
            <p><strong>Company Name:</strong> {selectedOffer.companyName}</p>
            <p><strong>Price:</strong> {selectedOffer.price}</p>
            <p><strong>Additional Info:</strong> {selectedOffer.additionalInfo}</p>
            <p><strong>Phone:</strong> {selectedOffer.phone}</p>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button style={denyBtnStyle}>Deny offer</button>
              <button style={approveBtnStyle} onClick={handleApprove}>Approve offer</button>
            </div>

            <button style={{ marginTop: '10px' }} onClick={() => setShowOfferBox(false)}>Close</button>
          </div>
        )}
      </main>
    </div>
  );
}

// ==== Styles ====

const navBtnStyle = {
  backgroundColor: 'white',
  color: 'black',
  padding: '10px',
  border: 'none',
  cursor: 'pointer',
  borderRadius: '20px',
};

const addBtnStyle = {
  backgroundColor: '#0a58ca',
  color: 'white',
  padding: '10px 16px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '14px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
};

const requestCardStyle = {
  border: '1px solid #ddd',
  padding: '16px',
  borderRadius: '10px',
  marginBottom: '20px',
};

const seeOfferBtnStyle = {
  backgroundColor: '#0a58ca',
  color: 'white',
  border: 'none',
  padding: '8px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
};

const offerBoxStyle = {
  background: '#e9f0ff',
  padding: '20px',
  borderRadius: '10px',
  marginTop: '30px',
};

const denyBtnStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

const approveBtnStyle = {
  backgroundColor: '#2ecc71',
  color: 'white',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};
