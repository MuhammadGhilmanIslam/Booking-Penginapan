"use client";

import { useState, useEffect, useRef } from "react";
import { Property } from "@/data/mockProperties";

interface BookingModalProps {
  property: Property;
  onClose: () => void;
}

interface FormData {
  checkIn: string;
  checkOut: string;
  guestCount: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

type Step = "dates" | "details" | "confirmed";

const INITIAL_FORM: FormData = {
  checkIn: "",
  checkOut: "",
  guestCount: 2,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  specialRequests: "",
};

export default function BookingModal({ property, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>("dates");
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingRef, setBookingRef] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const nights =
    form.checkIn && form.checkOut
      ? Math.round(
          (new Date(form.checkOut).getTime() -
            new Date(form.checkIn).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const totalPrice = nights > 0 ? nights * property.price : 0;

  const update = (field: keyof FormData, value: string | number) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };

  const validateDates = () => {
    const e: Record<string, string> = {};
    if (!form.checkIn) e.checkIn = "Please select a check-in date.";
    if (!form.checkOut) e.checkOut = "Please select a check-out date.";
    else if (form.checkIn && new Date(form.checkOut) <= new Date(form.checkIn)) {
      e.checkOut = "Check-out must be after check-in.";
    }
    if (form.guestCount < 1) e.guestCount = "At least 1 guest required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required.";
    if (!form.lastName.trim()) e.lastName = "Last name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateDetails()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: property.id,
          checkIn: form.checkIn,
          checkOut: form.checkOut,
          guestCount: form.guestCount,
          guestDetails: {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            phone: form.phone,
            specialRequests: form.specialRequests,
          },
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingRef(data.booking.bookingRef);
        setStep("confirmed");
      } else {
        const apiErrors: Record<string, string> = {};
        data.errors?.forEach((e: { field: string; message: string }) => {
          const key = e.field.replace("guestDetails.", "");
          apiErrors[key] = e.message;
        });
        setErrors(apiErrors);
      }
    } catch {
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] bg-[#1C1C1A]/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 animate-[fadeIn_0.3s_ease]"
    >
      <div className="relative bg-[#FAFAF8] w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)]">

        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-[#E8E4DD]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-1">
                {step === "confirmed" ? "Reservation Confirmed" : "Reserve Your Stay"}
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-[24px] font-light text-[#1C1C1A] leading-tight">
                {property.name}
              </h2>
              <p className="text-[12px] text-[#7A7267] mt-1">{property.location}</p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center text-[#7A7267] hover:text-[#1C1C1A] hover:bg-[#F0EBE3] rounded-full transition-all duration-200 mt-0.5"
              aria-label="Close"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Step indicator */}
          {step !== "confirmed" && (
            <div className="flex items-center gap-2 mt-5">
              {(["dates", "details"] as Step[]).map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium transition-all duration-300 ${
                      step === s
                        ? "bg-[#B8975A] text-white"
                        : s === "details" && step === "dates"
                        ? "bg-[#E8E4DD] text-[#7A7267]"
                        : "bg-[#1C1C1A] text-white"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span
                    className={`text-[10px] tracking-[0.15em] uppercase transition-colors duration-300 ${
                      step === s ? "text-[#1C1C1A]" : "text-[#B8B0A6]"
                    }`}
                  >
                    {s === "dates" ? "Dates" : "Guest Details"}
                  </span>
                  {i < 1 && <div className="w-8 h-px bg-[#E8E4DD] mx-1" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="px-8 py-7 max-h-[55vh] overflow-y-auto">

          {/* Step 1: Dates */}
          {step === "dates" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                    Check-in
                  </label>
                  <input
                    type="date"
                    min={todayStr}
                    value={form.checkIn}
                    onChange={(e) => update("checkIn", e.target.value)}
                    className={`w-full px-4 py-3 bg-white border text-[13px] text-[#1C1C1A] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 ${
                      errors.checkIn ? "border-red-400" : "border-[#E8E4DD]"
                    }`}
                  />
                  {errors.checkIn && (
                    <p className="text-red-400 text-[11px] mt-1">{errors.checkIn}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                    Check-out
                  </label>
                  <input
                    type="date"
                    min={form.checkIn || todayStr}
                    value={form.checkOut}
                    onChange={(e) => update("checkOut", e.target.value)}
                    className={`w-full px-4 py-3 bg-white border text-[13px] text-[#1C1C1A] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 ${
                      errors.checkOut ? "border-red-400" : "border-[#E8E4DD]"
                    }`}
                  />
                  {errors.checkOut && (
                    <p className="text-red-400 text-[11px] mt-1">{errors.checkOut}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                  Guests
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => update("guestCount", Math.max(1, form.guestCount - 1))}
                    className="w-10 h-10 border border-[#E8E4DD] text-[#7A7267] hover:border-[#B8975A] hover:text-[#B8975A] transition-colors duration-200 flex items-center justify-center text-lg"
                  >
                    −
                  </button>
                  <span className="text-[#1C1C1A] text-[15px] w-8 text-center font-light">
                    {form.guestCount}
                  </span>
                  <button
                    onClick={() =>
                      update("guestCount", Math.min(property.maxGuests, form.guestCount + 1))
                    }
                    className="w-10 h-10 border border-[#E8E4DD] text-[#7A7267] hover:border-[#B8975A] hover:text-[#B8975A] transition-colors duration-200 flex items-center justify-center text-lg"
                  >
                    +
                  </button>
                  <span className="text-[11px] text-[#B8B0A6]">
                    Max {property.maxGuests} guests
                  </span>
                </div>
              </div>

              {/* Price summary */}
              {nights > 0 && (
                <div className="bg-[#F5EFE6] p-4 mt-2">
                  <div className="flex justify-between text-[12px] text-[#7A7267] mb-2">
                    <span>
                      ${property.price.toLocaleString()} × {nights} night{nights > 1 ? "s" : ""}
                    </span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#E8E4DD]">
                    <span className="text-[13px] text-[#1C1C1A] font-medium">Total</span>
                    <span className="font-['Cormorant_Garamond'] text-[20px] text-[#1C1C1A]">
                      ${totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Guest Details */}
          {step === "details" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {(
                  [
                    { id: "firstName", label: "First Name" },
                    { id: "lastName", label: "Last Name" },
                  ] as { id: keyof FormData; label: string }[]
                ).map(({ id, label }) => (
                  <div key={id}>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={form[id] as string}
                      onChange={(e) => update(id, e.target.value)}
                      placeholder={label}
                      className={`w-full px-4 py-3 bg-white border text-[13px] text-[#1C1C1A] placeholder-[#C9B99A] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 ${
                        errors[id] ? "border-red-400" : "border-[#E8E4DD]"
                      }`}
                    />
                    {errors[id] && (
                      <p className="text-red-400 text-[11px] mt-1">{errors[id]}</p>
                    )}
                  </div>
                ))}
              </div>
              {(
                [
                  { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+62 812 3456 7890" },
                ] as { id: keyof FormData; label: string; type: string; placeholder: string }[]
              ).map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                    {label}
                  </label>
                  <input
                    type={type}
                    value={form[id] as string}
                    onChange={(e) => update(id, e.target.value)}
                    placeholder={placeholder}
                    className={`w-full px-4 py-3 bg-white border text-[13px] text-[#1C1C1A] placeholder-[#C9B99A] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 ${
                      errors[id] ? "border-red-400" : "border-[#E8E4DD]"
                    }`}
                  />
                  {errors[id] && (
                    <p className="text-red-400 text-[11px] mt-1">{errors[id]}</p>
                  )}
                </div>
              ))}
              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-2 font-medium">
                  Special Requests{" "}
                  <span className="normal-case tracking-normal text-[#B8B0A6] lowercase">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={form.specialRequests}
                  onChange={(e) => update("specialRequests", e.target.value)}
                  placeholder="Dietary requirements, room preferences, celebrations…"
                  className="w-full px-4 py-3 bg-white border border-[#E8E4DD] text-[13px] text-[#1C1C1A] placeholder-[#C9B99A] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 resize-none"
                />
              </div>
              {errors.general && (
                <p className="text-red-400 text-[12px]">{errors.general}</p>
              )}
            </div>
          )}

          {/* Step 3: Confirmed */}
          {step === "confirmed" && (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[#F5EFE6] border border-[#B8975A]/30 flex items-center justify-center mx-auto mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                  <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-2">
                Reservation Confirmed
              </p>
              <h3 className="font-['Cormorant_Garamond'] text-[28px] font-light text-[#1C1C1A] mb-2">
                We look forward to<br />welcoming you.
              </h3>
              <p className="text-[13px] text-[#7A7267] mb-6 leading-relaxed max-w-xs mx-auto">
                A confirmation has been sent to{" "}
                <span className="text-[#1C1C1A]">{form.email}</span>.
                Please check your inbox.
              </p>
              <div className="inline-block border border-[#E8E4DD] px-6 py-4 mb-6">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#7A7267] mb-1">Booking Reference</p>
                <p className="font-['Cormorant_Garamond'] text-[22px] text-[#B8975A] tracking-widest">
                  {bookingRef}
                </p>
              </div>
              <div className="space-y-1.5 text-[12px] text-[#7A7267]">
                <p>{property.name} · {property.location}</p>
                <p>
                  {form.checkIn} → {form.checkOut} · {nights} night{nights > 1 ? "s" : ""}
                </p>
                <p>
                  {form.guestCount} guest{form.guestCount > 1 ? "s" : ""} · Total:{" "}
                  <span className="text-[#1C1C1A] font-medium">${totalPrice.toLocaleString()}</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-8 pb-8 pt-4 border-t border-[#E8E4DD]">
          {step === "dates" && (
            <button
              onClick={() => validateDates() && setStep("details")}
              className="w-full bg-[#1C1C1A] text-white text-[11px] tracking-[0.25em] uppercase py-4 hover:bg-[#B8975A] transition-colors duration-300 font-medium"
            >
              Continue to Guest Details
            </button>
          )}
          {step === "details" && (
            <div className="flex gap-3">
              <button
                onClick={() => setStep("dates")}
                className="px-6 py-4 border border-[#E8E4DD] text-[#7A7267] text-[11px] tracking-[0.2em] uppercase hover:border-[#B8975A] hover:text-[#B8975A] transition-colors duration-200 font-medium"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-[#1C1C1A] text-white text-[11px] tracking-[0.25em] uppercase py-4 hover:bg-[#B8975A] transition-colors duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Confirming…
                  </>
                ) : (
                  "Confirm Reservation"
                )}
              </button>
            </div>
          )}
          {step === "confirmed" && (
            <button
              onClick={onClose}
              className="w-full border border-[#1C1C1A] text-[#1C1C1A] text-[11px] tracking-[0.25em] uppercase py-4 hover:bg-[#1C1C1A] hover:text-white transition-colors duration-300 font-medium"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
