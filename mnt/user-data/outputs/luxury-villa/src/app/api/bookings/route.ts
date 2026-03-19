// Path: src/app/api/bookings/route.ts
import { NextResponse } from "next/server";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

interface BookingPayload {
  propertyId: string;
  checkIn: string; // ISO date string: "2025-03-15"
  checkOut: string;
  guestCount: number;
  guestDetails: GuestDetails;
}

interface ValidationError {
  field: string;
  message: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateBookingRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "NXR-";
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

function validatePayload(body: Partial<BookingPayload>): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required top-level fields
  if (!body.propertyId?.trim()) {
    errors.push({ field: "propertyId", message: "Property ID is required." });
  }

  // Dates
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!body.checkIn) {
    errors.push({ field: "checkIn", message: "Check-in date is required." });
  } else {
    const checkInDate = new Date(body.checkIn);
    if (isNaN(checkInDate.getTime())) {
      errors.push({ field: "checkIn", message: "Invalid check-in date format." });
    } else if (checkInDate < today) {
      errors.push({ field: "checkIn", message: "Check-in date cannot be in the past." });
    }
  }

  if (!body.checkOut) {
    errors.push({ field: "checkOut", message: "Check-out date is required." });
  } else if (body.checkIn) {
    const checkInDate = new Date(body.checkIn);
    const checkOutDate = new Date(body.checkOut);
    if (isNaN(checkOutDate.getTime())) {
      errors.push({ field: "checkOut", message: "Invalid check-out date format." });
    } else if (checkOutDate <= checkInDate) {
      errors.push({ field: "checkOut", message: "Check-out must be after check-in." });
    }
    const nights = Math.round(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (nights > 90) {
      errors.push({ field: "checkOut", message: "Maximum stay is 90 nights." });
    }
  }

  // Guest count
  if (!body.guestCount || body.guestCount < 1) {
    errors.push({ field: "guestCount", message: "At least 1 guest is required." });
  } else if (body.guestCount > 20) {
    errors.push({ field: "guestCount", message: "Maximum 20 guests per booking." });
  }

  // Guest details
  const gd = body.guestDetails;
  if (!gd) {
    errors.push({ field: "guestDetails", message: "Guest details are required." });
  } else {
    if (!gd.firstName?.trim()) {
      errors.push({ field: "guestDetails.firstName", message: "First name is required." });
    }
    if (!gd.lastName?.trim()) {
      errors.push({ field: "guestDetails.lastName", message: "Last name is required." });
    }
    if (!gd.email?.trim()) {
      errors.push({ field: "guestDetails.email", message: "Email address is required." });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(gd.email)) {
      errors.push({ field: "guestDetails.email", message: "Invalid email address." });
    }
    if (!gd.phone?.trim()) {
      errors.push({ field: "guestDetails.phone", message: "Phone number is required." });
    }
  }

  return errors;
}

// ─── Handler ─────────────────────────────────────────────────────────────────

export async function POST(request: Request) {
  let body: Partial<BookingPayload>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Validate
  const errors = validatePayload(body);
  if (errors.length > 0) {
    return NextResponse.json(
      { success: false, errors },
      { status: 422 }
    );
  }

  const payload = body as BookingPayload;

  // Calculate nights & price estimate
  const checkInDate = new Date(payload.checkIn);
  const checkOutDate = new Date(payload.checkOut);
  const nights = Math.round(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  // In a real app you'd look up the property's price from DB.
  // Here we return a structured confirmation.
  const bookingRef = generateBookingRef();
  const confirmedAt = new Date().toISOString();

  return NextResponse.json(
    {
      success: true,
      message: "Your reservation is confirmed. A confirmation has been sent to your email.",
      booking: {
        bookingRef,
        confirmedAt,
        status: "CONFIRMED",
        propertyId: payload.propertyId,
        checkIn: payload.checkIn,
        checkOut: payload.checkOut,
        nights,
        guestCount: payload.guestCount,
        guest: {
          name: `${payload.guestDetails.firstName} ${payload.guestDetails.lastName}`,
          email: payload.guestDetails.email,
          phone: payload.guestDetails.phone,
        },
        specialRequests: payload.guestDetails.specialRequests || null,
      },
    },
    { status: 201 }
  );
}
