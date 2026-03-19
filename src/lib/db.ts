import fs from 'fs';
import path from 'path';
import { MOCK_PROPERTIES, Property } from '@/data/mockProperties';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

export interface Booking {
  id: string;
  propertyId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestCount: number;
  guestDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialRequests?: string;
  };
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  confirmedAt: string;
}

export interface DatabaseSchema {
  properties: Property[];
  bookings: Booking[];
}

function initDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initialData: DatabaseSchema = {
      properties: MOCK_PROPERTIES,
      bookings: [],
    };
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2), 'utf8');
  }
}

function readDB(): DatabaseSchema {
  initDB();
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data) as DatabaseSchema;
}

function writeDB(data: DatabaseSchema) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export const db = {
  // Properties
  getProperties: () => readDB().properties,
  getProperty: (id: string) => readDB().properties.find(p => p.id === id),
  addProperty: (property: Property) => {
    const data = readDB();
    data.properties.push(property);
    writeDB(data);
    return property;
  },
  updateProperty: (id: string, updates: Partial<Property>) => {
    const data = readDB();
    const index = data.properties.findIndex(p => p.id === id);
    if (index === -1) return null;
    data.properties[index] = { ...data.properties[index], ...updates };
    writeDB(data);
    return data.properties[index];
  },
  deleteProperty: (id: string) => {
    const data = readDB();
    data.properties = data.properties.filter(p => p.id !== id);
    writeDB(data);
  },

  // Bookings
  getBookings: () => readDB().bookings,
  getBooking: (id: string) => readDB().bookings.find(b => b.id === id),
  addBooking: (booking: Booking) => {
    const data = readDB();
    data.bookings.push(booking);
    writeDB(data);
    return booking;
  },
  updateBookingStatus: (id: string, status: Booking['status']) => {
    const data = readDB();
    const index = data.bookings.findIndex(b => b.id === id);
    if (index === -1) return null;
    data.bookings[index].status = status;
    writeDB(data);
    return data.bookings[index];
  },
};
