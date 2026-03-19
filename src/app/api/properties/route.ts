import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { Property } from "@/data/mockProperties";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get("region");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const featured = searchParams.get("featured");

  let filtered = [...db.getProperties()];

  if (region) {
    filtered = filtered.filter(
      (p) => p.region.toLowerCase() === region.toLowerCase()
    );
  }

  if (minPrice) {
    filtered = filtered.filter((p) => p.price >= parseInt(minPrice));
  }

  if (maxPrice) {
    filtered = filtered.filter((p) => p.price <= parseInt(maxPrice));
  }

  if (featured === "true") {
    filtered = filtered.filter((p) => p.featured);
  }

  return NextResponse.json(
    {
      success: true,
      count: filtered.length,
      data: filtered,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProperty: Property = {
      ...body,
      id: `prop_${Date.now().toString()}`,
    };
    
    db.addProperty(newProperty);
    
    return NextResponse.json(
      { success: true, data: newProperty },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body or missing required fields." },
      { status: 400 }
    );
  }
}
