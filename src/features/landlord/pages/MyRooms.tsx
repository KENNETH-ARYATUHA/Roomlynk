import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/apiClient';
import type { LandlordRoom } from '@/types';

export function MyRooms() {
  const [rooms, setRooms] = useState<LandlordRoom[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<LandlordRoom[]>('/landlord/rooms').then((result) => {
      if (result.ok && result.data) setRooms(result.data);
      else setError(result.error ?? 'Could not load your rooms.');
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <p>Loading your rooms…</p>;
  if (error) return <p className="form-error">{error}</p>;
  if (rooms.length === 0) return <p className="empty-state">You have no rooms yet.</p>;

  return (
    <section>
      <h2>My rooms</h2>
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card__body">
              <h3>{room.propertyName} · {room.label}</h3>
              <p className="room-card__meta">{room.roomType} · sleeps {room.capacity}</p>
              <p className="room-card__price">UGX {room.price.toLocaleString()} / {room.billingPeriod}</p>
              <p className="room-card__meta">Status: {room.status} · Visibility: {room.listingStatus}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}