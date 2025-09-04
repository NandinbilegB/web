'use client';

import React, { useEffect, useState } from 'react';

interface Destination {
  _id: string;
  name: string;
  province: string;
  sideseas: string;
  region: string;
}

export default function DestinationSelector({
  onSelectionChange,
}: {
  onSelectionChange: (ids: string[]) => void;
}) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    fetch('/api/destinations')
      .then((res) => res.json())
      .then(setDestinations)
      .catch(() => alert('Failed to load destinations'));
  }, []);

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const newIds = prev.includes(id)
        ? prev.filter((d) => d !== id)
        : [...prev, id];
      onSelectionChange(newIds);
      return newIds;
    });
  };

  const groupedByRegion = destinations.reduce<Record<string, Destination[]>>(
    (acc, dest) => {
      if (!acc[dest.region]) acc[dest.region] = [];
      acc[dest.region].push(dest);
      return acc;
    },
    {}
  );

  return (
    <div>
      <h3>Destinations (Select by Region)</h3>
      {Object.entries(groupedByRegion).map(([region, destList]) => (
        <div key={region} style={{ marginBottom: '30px' }}>
          <h4>{region}</h4>
          <table border={1} cellPadding={10} cellSpacing={0}>
            <thead>
              <tr>
                <th>Select</th>
                <th>Name</th>
                <th>Province</th>
                <th>Side Season</th>
              </tr>
            </thead>
            <tbody>
              {destList.map((dest) => (
                <tr key={dest._id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(dest._id)}
                      onChange={() => toggleSelection(dest._id)}
                    />
                  </td>
                  <td>{dest.name}</td>
                  <td>{dest.province}</td>
                  <td>{dest.sideseas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
