"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import "./Trips.css";

type Trip = { _id: string; tripName: string; photos: string[] };
type Props = { trips: Trip[] };

const TRIPS_PER_PAGE = 8;

export default function TripsGrid({ trips }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPage = Math.max(1, Number(searchParams.get("page") ?? 1));

  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    setPage(initialPage);
  }, [initialPage]);

  const totalPages = Math.max(1, Math.ceil(trips.length / TRIPS_PER_PAGE));

  const currentTrips = useMemo(() => {
    const start = (page - 1) * TRIPS_PER_PAGE;
    return trips.slice(start, start + TRIPS_PER_PAGE);
  }, [trips, page]);

  const goToPage = (p: number) => {
    const clamped = Math.min(Math.max(1, p), totalPages);
    // update URL ?page=<n> without full reload
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("page", String(clamped));
    router.push(`?${params.toString()}`);
    setPage(clamped);
    // optional: scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // build a compact slider: 1 ... [page-1] [page] [page+1] ... total
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const push = (n: number) => {
      if (!pages.includes(n) && n >= 1 && n <= totalPages) pages.push(n);
    };

    push(1);
    push(page - 1);
    push(page);
    push(page + 1);
    push(totalPages);
    return pages.sort((a, b) => a - b);
  }, [page, totalPages]);

  return (
    <>
      <div className="trip-grid">
        {currentTrips.map((trip) => (
          <div key={trip._id} className="trip-card">
            <Image
              src={trip.photos?.[0] || "/placeholder.png"}
              alt={trip.tripName}
              width={300}
              height={200}
              className="trip-image"
            />
            <h3 className="trip-name">{trip.tripName}</h3>

            <div className="trip-actions">
              <Link href={`/trips/${trip._id}`} className="overview-button">
                Overview
              </Link>
              {/* If you want Send Offer for companies, add your button here */}
            </div>
          </div>
        ))}
      </div>

      {/* Page slider */}
      {totalPages > 1 && (
        <nav className="pager" aria-label="Trips pagination">
          <button
            className="pager-btn"
            disabled={page === 1}
            onClick={() => goToPage(page - 1)}
          >
            ‹ Prev
          </button>

          {pageNumbers.map((n, i) => {
            const prev = pageNumbers[i - 1];
            const showDots = i > 0 && prev !== undefined && n - prev > 1;
            return (
              <span key={n}>
                {showDots && <span className="pager-ellipsis">…</span>}
                <button
                  className={`pager-num ${n === page ? "active" : ""}`}
                  onClick={() => goToPage(n)}
                  aria-current={n === page ? "page" : undefined}
                >
                  {n}
                </button>
              </span>
            );
          })}

          <button
            className="pager-btn"
            disabled={page === totalPages}
            onClick={() => goToPage(page + 1)}
          >
            Next ›
          </button>
        </nav>
      )}
    </>
  );
}
