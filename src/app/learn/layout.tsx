import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LearnLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  const { data: profile } = await supabase.from("profiles").select("username").eq("id", user.id).maybeSingle();
  if (!(profile?.username ?? user.user_metadata?.username)) redirect("/complete-profile");
  return children;
}
