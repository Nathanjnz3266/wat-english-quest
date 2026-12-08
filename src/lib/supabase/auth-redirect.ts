import { createClient } from "@/lib/supabase/server";

export async function getAuthenticatedRedirect() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .maybeSingle();

  const username = profile?.username ?? user.user_metadata?.username;
  return username ? "/learn" : "/complete-profile";
}
