'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminCompanyList.css'; // Custom CSS

type Company = {
  _id: string;
  companyName: string;
  isApproved: string; // ✅ string төрөл ("Yes" | "No")
};

export default function AdminCompanyList() {
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    axios.get('/api/company').then((res) => setCompanies(res.data));
  }, []);

  const approveCompany = async (id: string) => {
    try {
      await axios.put(`/api/admin/company/${id}/approve`);
      setCompanies((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, isApproved: "Yes" } : c
        )
      );
    } catch (err) {
      alert('Баталгаажуулахад алдаа гарлаа');
    }
  };

  const deleteCompany = async (id: string) => {
    try {
      await axios.delete(`/api/company/${id}`);
      setCompanies((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert('Цуцлахад алдаа гарлаа');
    }
  };

  return (
    <div className="admin-container">
      <h2 className="admin-title">Компанийн бүртгүүлсэн жагсаалт</h2>
      <div className="admin-list">
        {companies.map((company) => (
          <div className="admin-item" key={company._id}>
            <div className="company-info">
              <span className="company-name">{company.companyName}</span>
              <span className="approval-status">{company.isApproved}</span>
            </div>
            <div className="company-actions">
              <button
                className="action-button approve"
                onClick={() => approveCompany(company._id)}
                disabled={company.isApproved === "Yes"} // ✅ string-р шалгана
              >
                Баталгаажуулах
              </button>
              <button className="action-button delete" onClick={() => deleteCompany(company._id)}>
                Устгах
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
