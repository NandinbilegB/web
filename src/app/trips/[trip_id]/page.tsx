import "./TripDetail.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import TripActions from "./TripActions";

async function getTripById(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/trips/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}
async function getCompanyById(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/company/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function TripDetailPage({
  params,
}: {
  params: { trip_id: string };
}) {
  const trip = await getTripById(params.trip_id);

  if (!trip) return notFound();

  const company = await getCompanyById(trip.companyId);

  return (
    <div className="trip-detail-container">
      <h1 className="trip-title">Travelers requests</h1>

      <div className="trip-content">
        <Image
          src={trip.photos?.[0] || "/placeholder.png"}
          alt={trip.tripName}
          width={300}
          height={200}
          className="trip-image"
        />

        <div className="trip-info">
          <p>
            <strong>Trip duration:</strong> {trip.duration}
          </p>
          <p>
            <strong>Direction:</strong> {trip.direction}
          </p>
          <p>
            <strong>Group size:</strong> {trip.groupSize}
          </p>
          <p>
            <strong>Lists of the destinations:</strong>
          </p>
          <ul>
            {trip.destinations?.map((d: any) => (
              <li key={d._id}>{d.name}</li>
            ))}
          </ul>
        </div>
      </div>

      {company && (
        <div className="company-card">
          <h2>Company information</h2>
          <p>
            <strong>Company name:</strong> {company.companyName}
          </p>
          <p>
            <strong>Phone Number:</strong>{" "}
            {company.phoneNumber || "Утасны дугаар байхгүй"}
          </p>
          <p>
            <strong>E-mail:</strong> {company.email}
          </p>
          {company.website && (
            <p>
              <strong>Website:</strong>{" "}
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {company.website}
              </a>
            </p>
          )}
        </div>
      )}

      <TripActions tripId={trip._id} companyId={trip.companyId} />
    </div>
  );
}
