"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Property } from "@/data/mockProperties";

export default function PropertyEditPage({ params }: { params: { id: string } }) {
  const isNew = params.id === "new";
  const router = useRouter();
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<Partial<Property>>({
    name: "",
    location: "",
    region: "Bali",
    price: 0,
    currency: "USD",
    priceUnit: "night",
    images: [],
    shortDescription: "",
    longDescription: "",
    amenities: [],
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    tags: [],
    rating: 5.0,
    reviewCount: 0,
    featured: false,
  });

  const [rawImages, setRawImages] = useState("");
  const [rawAmenities, setRawAmenities] = useState("");
  const [rawTags, setRawTags] = useState("");

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/properties/${params.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setForm(data.data);
            setRawImages(data.data.images?.join("\n") || "");
            setRawAmenities(data.data.amenities?.join(", ") || "");
            setRawTags(data.data.tags?.join(", ") || "");
          } else {
            setError(data.error || "Failed to load property");
          }
          setLoading(false);
        })
        .catch(() => {
          setError("An error occurred while fetching.");
          setLoading(false);
        });
    }
  }, [isNew, params.id]);

  const updateField = (field: keyof Property, value: any) => {
    setForm(f => ({ ...f, [field]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload: Partial<Property> = {
        ...form,
        images: rawImages.split("\n").map(s => s.trim()).filter(Boolean),
        amenities: rawAmenities.split(",").map(s => s.trim()).filter(Boolean),
        tags: rawTags.split(",").map(s => s.trim()).filter(Boolean),
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        maxGuests: Number(form.maxGuests),
        rating: Number(form.rating),
        reviewCount: Number(form.reviewCount),
      };

      const url = isNew ? `/api/properties` : `/api/properties/${params.id}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      
      if (data.success) {
        router.push("/admin/properties");
        router.refresh();
      } else {
        setError(data.error || "Failed to save property");
        setSaving(false);
      }
    } catch {
      setError("An unexpected error occurred.");
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6 max-w-4xl">
        <div className="h-10 bg-[#F0EBE3] rounded w-64" />
        <div className="h-[600px] bg-[#F0EBE3] rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/properties" className="w-10 h-10 flex items-center justify-center border border-[#E8E4DD] rounded hover:border-[#1C1C1A] transition-colors">
          ←
        </Link>
        <h1 className="font-['Cormorant_Garamond'] text-3xl">
          {isNew ? "Add New Property" : "Edit Property"}
        </h1>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 border border-red-200 rounded text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        <div className="bg-white p-8 border border-[#E8E4DD] rounded-xl shadow-sm space-y-6">
          <h2 className="font-['Cormorant_Garamond'] text-xl border-b border-[#E8E4DD] pb-4">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Property Name</label>
              <input required type="text" value={form.name} onChange={e => updateField('name', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Location</label>
              <input required type="text" value={form.location} onChange={e => updateField('location', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Region</label>
              <select value={form.region} onChange={e => updateField('region', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded">
                <option value="Bali">Bali</option>
                <option value="Lombok">Lombok</option>
                <option value="Java">Java</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="flex items-center pt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={e => updateField('featured', e.target.checked)} className="w-5 h-5 accent-[#B8975A]" />
                <span className="text-[12px] uppercase tracking-wider">Featured Property</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 border border-[#E8E4DD] rounded-xl shadow-sm space-y-6">
          <h2 className="font-['Cormorant_Garamond'] text-xl border-b border-[#E8E4DD] pb-4">Pricing & Details</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Price per Night</label>
              <input required type="number" min="0" value={form.price} onChange={e => updateField('price', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Bedrooms</label>
              <input required type="number" min="0" value={form.bedrooms} onChange={e => updateField('bedrooms', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Bathrooms</label>
              <input required type="number" min="0" value={form.bathrooms} onChange={e => updateField('bathrooms', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Max Guests</label>
              <input required type="number" min="1" value={form.maxGuests} onChange={e => updateField('maxGuests', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 border border-[#E8E4DD] rounded-xl shadow-sm space-y-6">
          <h2 className="font-['Cormorant_Garamond'] text-xl border-b border-[#E8E4DD] pb-4">Content & Media (View Detail)</h2>
          
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2">Short Description</label>
            <textarea required rows={2} value={form.shortDescription} onChange={e => updateField('shortDescription', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded resize-none" />
          </div>
          
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-2 font-medium">Long Description (Shown on Detail Page)</label>
            <textarea required rows={6} value={form.longDescription} onChange={e => updateField('longDescription', e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded resize-y" />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-1 font-medium">Amenities</label>
            <p className="text-[10px] text-[#7A7267] mb-2">Separate with commas (e.g., Private Pool, WiFi, Daily Breakfast)</p>
            <input type="text" value={rawAmenities} onChange={e => setRawAmenities(e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-1 font-medium">Tags</label>
            <p className="text-[10px] text-[#7A7267] mb-2">Separate with commas (e.g., Beachside, Design Villa, Sunset Views)</p>
            <input type="text" value={rawTags} onChange={e => setRawTags(e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded" />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#B8975A] mb-1 font-medium">Image URLs</label>
            <p className="text-[10px] text-[#7A7267] mb-2">Enter one URL per line</p>
            <textarea required rows={4} value={rawImages} onChange={e => setRawImages(e.target.value)} className="w-full border border-[#E8E4DD] p-3 text-[13px] outline-none focus:border-[#B8975A] rounded resize-y font-mono" />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <Link href="/admin/properties" className="px-8 py-3 border border-[#E8E4DD] text-[10px] tracking-[0.2em] uppercase hover:bg-gray-50 rounded transition-colors">
            Cancel
          </Link>
          <button type="submit" disabled={saving} className="px-10 py-3 bg-[#1C1C1A] text-white text-[10px] tracking-[0.2em] uppercase hover:bg-[#B8975A] rounded transition-colors disabled:opacity-50">
            {saving ? "Saving..." : "Save Property"}
          </button>
        </div>
      </form>
    </div>
  );
}
