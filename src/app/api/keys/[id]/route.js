import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function PUT(request, { params }) {
  const payload = await request.json();
  const { id } = await params;

  const { data, error } = await supabaseAdmin
    .from("api_keys")
    .update({
      name: payload.name,
      type: payload.type,
      usage: payload.usage ?? 0,
      key: payload.key,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("[API_KEYS_PUT]", error);
    return NextResponse.json(
      { message: "Failed to update API key", details: error.message, hint: error.hint },
      { status: 500 },
    );
  }

  return NextResponse.json(data);
}

export async function DELETE(_request, { params }) {
  const { id } = await params;

  const { error } = await supabaseAdmin.from("api_keys").delete().eq("id", id);

  if (error) {
    console.error("[API_KEYS_DELETE]", error);
    return NextResponse.json(
      { message: "Failed to delete API key", details: error.message, hint: error.hint },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}

