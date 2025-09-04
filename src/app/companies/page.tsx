"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Companies.css";
import { useRouter } from "next/navigation";

type Company = {
  _id: string;
  companyName: string;
  email: string;
  phone: string;
  website: string;
  image: string;
  description: string;
  isApproved: string; // ✅ зөв бичигдсэн
};

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const router = useRouter();

  useEffect(() => {
    axios
      .get<Company[]>("/api/company")
      .then((res) => setCompanies(res.data))
      .catch((err) => console.error("Error fetching companies:", err));
  }, []);

  return (
    <div className="companies-container">
      <h2 className="companies-title">Approved company list</h2>

      <div className="companies-grid">
        {companies
          .filter((company) => company.isApproved === "Yes")
          .map((company) => (
            <div key={company._id} className="company-card">
              <img
                src={company.image || "/picture-source/logo.png"}
                alt={company.companyName}
                className="company-image"
              />
              <h3 className="company-name">{company.companyName}</h3>
              <p className="company-contact">
                {company.email} | {company.phone}
              </p>
              <p className="company-description">{company.description}</p>
              <div className="company-footer">
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="company-button"
                >
                  Website
                </a>
                <button
                  className="company-button"
                  onClick={() => router.push(`/company-trips/${company._id}`)}
                >
                  Trips
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
