import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const allowedProfileFields = ["display_name", "avatar_url", "locale"] as const;

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("id, username, display_name, avatar_url, locale, current_rank, xp_total, streak_days, last_active_on, created_at, updated_at")
      .eq("id", user.id)
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Unable to load profile", detail: error.message },
        { status: 500 },
      );
    }

    const { data: role, error: roleError } = await supabase.rpc("current_account_role");
    if (roleError) {
      return NextResponse.json({ error: "Unable to load account role." }, { status: 500 });
    }

    return NextResponse.json({ user: { id: user.id, email: user.email }, profile, role: role ?? "learner" });
  } catch {
    return NextResponse.json(
      { error: "Supabase is not configured or unavailable." },
      { status: 503 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const body = payload as Record<string, unknown>;
    const updates: import("@/lib/supabase/database.types").TablesUpdate<"profiles"> = {};

    for (const field of allowedProfileFields) {
      const value = body[field];
      if (value === undefined) continue;
      if (typeof value !== "string" || value.length > 300) {
        return NextResponse.json({ error: `Invalid ${field}` }, { status: 400 });
      }
      if (field === "display_name") updates.display_name = value;
      if (field === "avatar_url") updates.avatar_url = value;
      if (field === "locale") updates.locale = value;
    }

    if (updates.locale && !["th", "en"].includes(updates.locale)) {
      return NextResponse.json({ error: "Locale must be th or en" }, { status: 400 });
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No editable fields provided" }, { status: 400 });
    }

    updates.updated_at = new Date().toISOString();

    const { data: profile, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select("id, username, display_name, avatar_url, locale, current_rank, xp_total, streak_days, updated_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Unable to update profile", detail: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ profile });
  } catch {
    return NextResponse.json(
      { error: "Invalid request or Supabase is unavailable." },
      { status: 400 },
    );
  }
}
