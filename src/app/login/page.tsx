import AuthForm from "@/components/auth-forms";
import { getAuthenticatedRedirect } from "@/lib/supabase/auth-redirect";
import { redirect } from "next/navigation";

export const metadata = { title: "Log in | WAT English Quest", description: "Sign in to your WAT English Quest account." };

export default async function LoginPage() {
  const destination = await getAuthenticatedRedirect();
  if (destination) redirect(destination);
  return <AuthForm mode="login"/>;
}
