import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Donation from "@/models/Donation";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    const donation = await Donation.create(body);

    return NextResponse.json({ 
      success: true, 
      message: "Donation recorded successfully", 
      data: donation 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: "Failed to process donation" }, { status: 500 });
  }
}