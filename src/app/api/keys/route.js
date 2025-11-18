import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("api_keys")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[API_KEYS_GET]", error);
    return NextResponse.json(
      { message: "Failed to load API keys", details: error.message, hint: error.hint },
      { status: 500 },
    );
  }

  return NextResponse.json(data);
}

export async function POST(request) {
  const payload = await request.json();

  const insertData = {
    name: payload.name,
    type: payload.type,
    usage: payload.usage ?? 0,
    key: payload.key,
  };

  const { data, error } = await supabaseAdmin.from("api_keys").insert(insertData).select().single();

  if (error) {
    console.error("[API_KEYS_POST]", error);
    return NextResponse.json(
      { message: "Failed to create API key", details: error.message, hint: error.hint },
      { status: 500 },
    );
  }

  return NextResponse.json(data, { status: 201 });
}

