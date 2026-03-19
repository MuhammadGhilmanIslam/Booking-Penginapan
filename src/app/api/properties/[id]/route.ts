import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const property = db.getProperty(params.id);

  if (!property) {
    return NextResponse.json(
      { success: false, error: "Property not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { success: true, data: property },
    { status: 200 }
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const updates = await request.json();
    const updatedProperty = db.updateProperty(params.id, updates);

    if (!updatedProperty) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: updatedProperty },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  db.deleteProperty(params.id);
  
  return NextResponse.json(
    { success: true, message: "Property deleted successfully" },
    { status: 200 }
  );
}
