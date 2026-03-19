"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Property } from "@/data/mockProperties";
import { Booking } from "@/lib/db";

export default function AdminDashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/properties").then(res => res.json()),
      fetch("/api/bookings").then(res => res.json())
    ]).then(([propData, bookData]) => {
      if (propData.success) setProperties(propData.data);
      if (bookData.success) setBookings(bookData.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-32 bg-[#F0EBE3] rounded-xl" />
        <div className="h-64 bg-[#F0EBE3] rounded-xl" />
      </div>
    );
  }

  const newBookings = bookings.filter(b => b.status === "CONFIRMED").length;

  return (
    <div>
      <h1 className="font-['Cormorant_Garamond'] text-3xl mb-8">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl border border-[#E8E4DD] shadow-sm">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Total Bookings</p>
          <p className="font-['Cormorant_Garamond'] text-4xl">{bookings.length}</p>
        </div>
        <div className="bg-[#1C1C1A] text-white p-6 rounded-xl shadow-sm">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-2">New Bookings</p>
          <p className="font-['Cormorant_Garamond'] text-4xl">{newBookings}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#E8E4DD] shadow-sm">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Total Properties</p>
          <p className="font-['Cormorant_Garamond'] text-4xl">{properties.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl border border-[#E8E4DD] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E8E4DD] flex justify-between items-center">
            <h2 className="font-['Cormorant_Garamond'] text-xl">Recent Bookings</h2>
            <Link href="/admin/bookings" className="text-[10px] tracking-[0.2em] uppercase text-[#B8975A] hover:text-[#9A7D4A]">
              View All
            </Link>
          </div>
          <div className="divide-y divide-[#E8E4DD]">
            {bookings.slice(0, 5).map(b => (
              <div key={b.id} className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[14px]">{b.guestDetails.firstName} {b.guestDetails.lastName}</p>
                  <p className="text-[12px] text-[#7A7267]">{new Date(b.checkIn).toLocaleDateString()} - {new Date(b.checkOut).toLocaleDateString()}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full border ${
                  b.status === 'CONFIRMED' ? 'border-green-200 bg-green-50 text-green-700' :
                  b.status === 'CANCELLED' ? 'border-red-200 bg-red-50 text-red-700' :
                  'border-blue-200 bg-blue-50 text-blue-700'
                }`}>
                  {b.status}
                </span>
              </div>
            ))}
            {bookings.length === 0 && (
              <div className="p-8 text-center text-[#7A7267] text-[13px]">No bookings yet.</div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-[#E8E4DD] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E8E4DD]">
            <h2 className="font-['Cormorant_Garamond'] text-xl">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-4">
            <Link href="/admin/properties/new" className="block w-full text-center px-4 py-3 bg-[#1C1C1A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#B8975A] transition-colors rounded">
              Add New Property
            </Link>
            <Link href="/admin/properties" className="block w-full text-center px-4 py-3 border border-[#E8E4DD] text-[11px] tracking-[0.2em] uppercase hover:border-[#B8975A] hover:text-[#B8975A] transition-colors rounded">
              Manage Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
