import { NextResponse } from "next/server";
import { touristPhrases } from "@/data/tourist-phrases";

export async function GET() {
  return NextResponse.json(touristPhrases);
}
