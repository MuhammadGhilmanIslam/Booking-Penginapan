import { NextResponse } from "next/server";
import { db, Booking } from "@/lib/db";

interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

interface BookingPayload {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  guestDetails: GuestDetails;
}

interface ValidationError {
  field: string;
  message: string;
}

function generateBookingRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "ARV-";
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

function validatePayload(body: Partial<BookingPayload>): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!body.propertyId?.trim()) {
    errors.push({ field: "propertyId", message: "Property ID is required." });
  }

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

  if (!body.guestCount || body.guestCount < 1) {
    errors.push({ field: "guestCount", message: "At least 1 guest is required." });
  } else if (body.guestCount > 20) {
    errors.push({ field: "guestCount", message: "Maximum 20 guests per booking." });
  }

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

  const errors = validatePayload(body);
  if (errors.length > 0) {
    return NextResponse.json(
      { success: false, errors },
      { status: 422 }
    );
  }

  const payload = body as BookingPayload;

  const checkInDate = new Date(payload.checkIn);
  const checkOutDate = new Date(payload.checkOut);
  const nights = Math.round(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  const bookingRef = generateBookingRef();
  const confirmedAt = new Date().toISOString();

  const booking: Booking = {
    id: bookingRef,
    propertyId: payload.propertyId,
    checkIn: payload.checkIn,
    checkOut: payload.checkOut,
    nights,
    guestCount: payload.guestCount,
    guestDetails: {
      firstName: payload.guestDetails.firstName,
      lastName: payload.guestDetails.lastName,
      email: payload.guestDetails.email,
      phone: payload.guestDetails.phone,
      specialRequests: payload.guestDetails.specialRequests || undefined,
    },
    status: 'CONFIRMED',
    confirmedAt,
  };

  db.addBooking(booking);

  return NextResponse.json(
    {
      success: true,
      message: "Your reservation is confirmed. A confirmation has been sent to your email.",
      booking: booking,
    },
    { status: 201 }
  );
}

export async function GET() {
  const bookings = db.getBookings();
  
  // Sort latest bookings first
  const sorted = [...bookings].sort((a, b) => 
    new Date(b.confirmedAt).getTime() - new Date(a.confirmedAt).getTime()
  );

  return NextResponse.json(
    { success: true, count: sorted.length, data: sorted },
    { status: 200 }
  );
}
