"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Property } from "@/data/mockProperties";

export default function PropertiesManagementPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = () => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProperties(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    
    try {
      const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setProperties(properties.filter(p => p.id !== id));
      } else {
        alert("Failed to delete property.");
      }
    } catch {
      alert("An error occurred.");
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-10 bg-[#F0EBE3] rounded w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-64 bg-[#F0EBE3] rounded" />)}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-['Cormorant_Garamond'] text-3xl">Properties Management</h1>
        <Link 
          href="/admin/properties/new" 
          className="bg-[#1C1C1A] text-white text-[10px] tracking-[0.2em] uppercase px-6 py-3 hover:bg-[#B8975A] transition-colors rounded"
        >
          Add New Property
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="bg-white border border-[#E8E4DD] rounded-xl overflow-hidden shadow-sm flex flex-col group">
            <div className="relative aspect-[4/3] bg-[#F0EBE3] overflow-hidden">
              <Image
                src={property.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'}
                alt={property.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {property.featured && (
                <div className="absolute top-3 left-3 bg-[#B8975A] px-2 py-1 text-white text-[9px] tracking-[0.2em] uppercase">
                  Featured
                </div>
              )}
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-1">{property.location}</p>
              <h3 className="font-['Cormorant_Garamond'] text-xl leading-tight mb-2 truncate">{property.name}</h3>
              <p className="text-[12px] text-[#7A7267] line-clamp-2 mb-4 flex-1">
                {property.shortDescription}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-[#E8E4DD]">
                <div className="text-[13px] font-medium">
                  ${property.price} <span className="text-[10px] text-[#7A7267] font-normal">/ {property.priceUnit}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Link 
                    href={`/admin/properties/${property.id}`}
                    className="text-[10px] uppercase tracking-wider text-[#1C1C1A] hover:text-[#B8975A] font-medium border border-[#E8E4DD] px-3 py-1.5 rounded transition-colors"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(property.id, property.name)}
                    className="text-[10px] uppercase tracking-wider text-red-600 hover:bg-red-50 border border-transparent font-medium px-3 py-1.5 rounded transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {properties.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-[#E8E4DD] rounded-xl flex flex-col items-center justify-center">
            <h3 className="font-['Cormorant_Garamond'] text-2xl mb-2">No properties found</h3>
            <p className="text-[13px] text-[#7A7267] mb-6">You haven&apos;t added any properties yet.</p>
            <Link 
              href="/admin/properties/new" 
              className="bg-[#1C1C1A] text-white text-[10px] tracking-[0.2em] uppercase px-6 py-3 hover:bg-[#B8975A] transition-colors rounded"
            >
              Add Your First Property
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
