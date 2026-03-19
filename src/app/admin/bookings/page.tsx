"use client";

import { useEffect, useState } from "react";
import { Booking } from "@/lib/db";
import { Property } from "@/data/mockProperties";

export default function BookingsManagementPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [properties, setProperties] = useState<Record<string, Property>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/bookings").then(res => res.json()),
      fetch("/api/properties").then(res => res.json())
    ]).then(([bData, pData]) => {
      if (bData.success) {
        setBookings(bData.data);
      }
      if (pData.success) {
        const propMap: Record<string, Property> = {};
        pData.data.forEach((p: Property) => {
          propMap[p.id] = p;
        });
        setProperties(propMap);
      }
      setLoading(false);
    });
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus as any } : b));
      } else {
        alert("Failed to update status");
      }
    } catch (e) {
      alert("An error occurred");
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-10 bg-[#F0EBE3] rounded w-64" />
        <div className="h-96 bg-[#F0EBE3] rounded-xl" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-['Cormorant_Garamond'] text-3xl mb-8">Bookings Management</h1>

      <div className="bg-white rounded-xl border border-[#E8E4DD] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#FAFAF8] text-[10px] tracking-[0.2em] uppercase text-[#7A7267] border-b border-[#E8E4DD]">
              <tr>
                <th className="px-6 py-4 font-medium">Booking Ref</th>
                <th className="px-6 py-4 font-medium">Guest</th>
                <th className="px-6 py-4 font-medium">Property</th>
                <th className="px-6 py-4 font-medium">Dates</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DD]">
              {bookings.map(booking => {
                const property = properties[booking.propertyId];
                return (
                  <tr key={booking.id} className="hover:bg-[#FAFAF8] transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-['Cormorant_Garamond'] text-[16px] text-[#B8975A] font-medium tracking-widest">
                        {booking.id}
                      </span>
                      <div className="text-[10px] text-[#B8B0A6] mt-1">
                        {new Date(booking.confirmedAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-[13px]">
                        {booking.guestDetails.firstName} {booking.guestDetails.lastName}
                      </div>
                      <div className="text-[11px] text-[#7A7267] mt-0.5">{booking.guestDetails.email}</div>
                      <div className="text-[11px] text-[#7A7267]">{booking.guestDetails.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-[13px]">{property?.name || "Unknown"}</div>
                      <div className="text-[11px] text-[#7A7267]">{booking.guestCount} guests, {booking.nights} nights</div>
                    </td>
                    <td className="px-6 py-4 text-[12px] text-[#7A7267]">
                      {new Date(booking.checkIn).toLocaleDateString()}
                      <br />↓<br />
                      {new Date(booking.checkOut).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] tracking-wider px-2 py-1 rounded-full border ${
                        booking.status === 'CONFIRMED' ? 'border-green-200 bg-green-50 text-green-700' :
                        booking.status === 'CANCELLED' ? 'border-red-200 bg-red-50 text-red-700' :
                        'border-blue-200 bg-blue-50 text-blue-700'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select
                        value={booking.status}
                        onChange={(e) => updateStatus(booking.id, e.target.value)}
                        className="text-[11px] border border-[#E8E4DD] px-3 py-1.5 focus:outline-none focus:border-[#B8975A] bg-white cursor-pointer rounded"
                      >
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <div className="p-12 text-center text-[#7A7267]">
              No bookings have been made yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
