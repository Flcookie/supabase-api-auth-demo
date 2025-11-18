import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function POST(request) {
  try {
    const { key } = await request.json();

    if (!key) {
      return NextResponse.json(
        { valid: false, message: "API key is required" },
        { status: 400 }
      );
    }

    // Check if the API key exists in the database
    const { data, error } = await supabaseAdmin
      .from("api_keys")
      .select("id, name, type")
      .eq("key", key)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { valid: false, message: "Invalid API key" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { valid: true, message: "Valid API key", keyData: data },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API_KEY_VALIDATE]", error);
    return NextResponse.json(
      { valid: false, message: "Error validating API key" },
      { status: 500 }
    );
  }
}

