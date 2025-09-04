"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import "../admin-company-control/AdminCompanyList.css"; // Та CSS-аа хуваалцаж ашиглаж болно
type RequestItem = {
  _id: string;
  description: string;
  status: string;
  userId: {
    email: string;
    firstName: string;
  };
  offers: any[]; // Та хүсвэл зөв тодорхойлж болно
};

export default function AdminRequestList() {
  const [requests, setRequests] = useState<RequestItem[]>([]);

  useEffect(() => {
    axios.get("/api/requests").then((res) => setRequests(res.data));
  }, []);

  return (
    <div className="admin-container">
      <h2 className="admin-title">Хүсэлтүүд</h2>
      <div className="admin-list">
        {requests.map((req, index) => (
          <div className="admin-item" key={req._id}>
            <div className="company-info">
              <span className="company-name">Хүсэлт {index + 1}</span>
              <span className="approval-status">{req.status}</span>
            </div>
            <div className="company-actions">
              <button
                className="action-button edit"
                onClick={() => {
                  window.location.href = `mailto:${req.userId.email}`;
                }}
              >
                Холбогдох e-mail
              </button>
              <button className="action-button delete" disabled>
                {req.status}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
