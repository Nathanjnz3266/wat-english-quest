import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const validRoles = ["learner", "staff", "developer"] as const;
type AccountRole = (typeof validRoles)[number];

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    }

    const { data, error } = await supabase.rpc("admin_list_accounts");
    if (error) {
      const forbidden = error.code === "42501" || error.message.toLowerCase().includes("developer role required");
      return NextResponse.json(
        { error: forbidden ? "Developer access required." : "Unable to load accounts." },
        { status: forbidden ? 403 : 500 },
      );
    }

    return NextResponse.json({ accounts: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Service temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    }

    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const body = payload as Record<string, unknown>;
    const userId = typeof body.userId === "string" ? body.userId : "";
    const role = body.role;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId)
      || typeof role !== "string"
      || !validRoles.includes(role as AccountRole)) {
      return NextResponse.json({ error: "Choose a valid account and role." }, { status: 400 });
    }

    const { data, error } = await supabase.rpc("admin_set_account_role", {
      p_user_id: userId,
      p_role: role,
    });
    if (error) {
      const forbidden = error.code === "42501" || error.message.toLowerCase().includes("developer role required");
      const conflict = error.code === "23514";
      return NextResponse.json(
        { error: conflict ? "The last Developer account cannot be demoted." : forbidden ? "Developer access required." : "Unable to update this role." },
        { status: forbidden ? 403 : conflict ? 409 : 400 },
      );
    }

    return NextResponse.json({ success: true, role: data });
  } catch {
    return NextResponse.json({ error: "Invalid request or service unavailable." }, { status: 400 });
  }
}
