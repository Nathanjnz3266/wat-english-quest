import AuthForm from "@/components/auth-forms";
import { getAuthenticatedRedirect } from "@/lib/supabase/auth-redirect";
import { redirect } from "next/navigation";

export const metadata = { title: "Create an account | WAT English Quest", description: "Create your WAT English Quest account." };

export default async function RegisterPage() {
  const destination = await getAuthenticatedRedirect();
  if (destination) redirect(destination);
  return <AuthForm mode="register"/>;
}
