"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "register" | "login";

function GoogleMark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.72-.06-1.42-.18-2.1H12v3.97h5.38a4.6 4.6 0 0 1-2 3.02v2.47h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.41l-3.24-2.47c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.13H3.06v2.55A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.95a6 6 0 0 1 0-3.9V7.5H3.06a10 10 0 0 0 0 9l3.35-2.55Z"/><path fill="#EA4335" d="M12 5.92c1.47 0 2.78.5 3.82 1.5l2.87-2.87C16.96 2.97 14.7 2 12 2a10 10 0 0 0-8.94 5.5l3.35 2.55C7.2 7.68 9.4 5.92 12 5.92Z"/></svg>;
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ firstname:"", lastname:"", username:"", email:"", phone:"", password:"", confirmPassword:"" });
  const update = (key: keyof typeof form, value: string) => setForm(current => ({...current,[key]:value}));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setSuccess("");
    if (isRegister && form.password !== form.confirmPassword) { setError("Passwords do not match. Please check and try again."); return; }
    if (isRegister && form.password.length < 8) { setError("Use at least 8 characters for your password."); return; }
    setLoading(true);
    try {
      const supabase = createClient();
      if (isRegister) {
        const displayName = [form.firstname.trim(),form.lastname.trim()].filter(Boolean).join(" ");
        const { data, error: authError } = await supabase.auth.signUp({
          email: form.email.trim().toLowerCase(),
          password: form.password,
          options: { data: { firstname:form.firstname.trim(), lastname:form.lastname.trim(), username:form.username.trim().toLowerCase(), phone:form.phone.trim(), display_name:displayName, full_name:displayName }, emailRedirectTo: `${window.location.origin}/auth/callback?next=/learn` }
        });
        if (authError) throw authError;
        if (data.session) router.push("/learn");
        else setSuccess("Your account is almost ready. Check your email to confirm your address, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email:form.email.trim().toLowerCase(), password:form.password });
        if (authError) throw authError;
        router.push("/learn");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setLoading(false); }
  }

  async function signInGoogle() {
    setError(""); setGoogleLoading(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({ provider:"google", options:{ redirectTo:`${window.location.origin}/auth/callback?next=/complete-profile`, queryParams:{ access_type:"offline", prompt:"select_account" } } });
      if (authError) throw authError;
    } catch (err) { setError(err instanceof Error ? err.message : "Google sign-in is unavailable right now."); setGoogleLoading(false); }
  }

  return <main className="auth-page">
    <aside className="auth-story">
      <Link href="/" className="landing-brand auth-brand"><span className="brand-symbol">WQ</span><span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span></Link>
      <div className="auth-story-content"><span className="section-eyebrow">YOUR NEXT CHAPTER / USA</span><h1>{isRegister ? <>A little practice.<br/><em>A bigger world.</em></> : <>Welcome<br/><em>back.</em></>}</h1><p>{isRegister ? "Build the English confidence to make your Work & Travel experience count. Your journey starts with one step." : "Pick up where you left off. Your next lesson, new words and next milestone are waiting."}</p><div className="auth-story-art"><div className="auth-art-circle"></div><div className="auth-art-card"><small>WQ / FIELD NOTES</small><b>MAKE ROOM<br/><em>FOR WHAT&apos;S NEXT.</em></b><span>WORK & TRAVEL USA <i>↗</i></span></div><span className="auth-art-tag">LEARN · PRACTICE · GROW</span></div></div>
      <div className="auth-story-footer"><span>LEARN HONESTLY.</span><span>COMMUNICATE CLEARLY.</span><span>GROW EVERY DAY.</span></div>
    </aside>
    <section className="auth-main">
      <div className="auth-mobile-brand"><Link href="/" className="landing-brand"><span className="brand-symbol">WQ</span><span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span></Link></div>
      <div className="auth-form-wrap">
        <div className="auth-heading"><span className="section-eyebrow">{isRegister ? "CREATE YOUR ACCOUNT" : "MEMBER ACCESS"}</span><h2>{isRegister ? "Start your journey" : "Sign in to continue"}</h2><p>{isRegister ? "Set up your account and get ready to grow." : "Good to see you again. Let's keep moving."}</p></div>
        <form className="auth-form" onSubmit={submit}>
          {isRegister && <div className="auth-field-grid"><label className="auth-field"><span>Firstname</span><input autoComplete="given-name" required value={form.firstname} onChange={e=>update("firstname",e.target.value)} placeholder="Your first name"/></label><label className="auth-field"><span>Lastname</span><input autoComplete="family-name" required value={form.lastname} onChange={e=>update("lastname",e.target.value)} placeholder="Your last name"/></label></div>}
          {isRegister && <label className="auth-field"><span>Username</span><input autoComplete="username" minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" required value={form.username} onChange={e=>update("username",e.target.value)} placeholder="Choose a username"/><small>3–24 characters · letters, numbers and underscores</small></label>}
          <label className="auth-field"><span>Email address</span><input type="email" autoComplete="email" required value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
          {isRegister && <label className="auth-field"><span>Phone number <i>Optional</i></span><input type="tel" autoComplete="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+66 8X XXX XXXX"/></label>}
          <label className="auth-field"><span>Password</span><div className="password-wrap"><input type={showPassword?"text":"password"} autoComplete={isRegister?"new-password":"current-password"} minLength={isRegister?8:undefined} required value={form.password} onChange={e=>update("password",e.target.value)} placeholder={isRegister?"Create a password":"Enter your password"}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?"HIDE":"SHOW"}</button></div>{isRegister && <small>At least 8 characters</small>}</label>
          {isRegister ? <label className="auth-field"><span>Confirm password</span><div className="password-wrap"><input type={showConfirm?"text":"password"} autoComplete="new-password" required value={form.confirmPassword} onChange={e=>update("confirmPassword",e.target.value)} placeholder="Enter your password again"/><button type="button" onClick={()=>setShowConfirm(v=>!v)} aria-label={showConfirm?"Hide confirmation":"Show confirmation"}>{showConfirm?"HIDE":"SHOW"}</button></div></label> : <div className="auth-forgot"><span>Secure sign in</span><Link href="/reset-password">Forgot password?</Link></div>}
          {error && <p className="auth-message error" role="alert">{error}</p>}
          {success && <p className="auth-message success" role="status">{success}</p>}
          <button className="auth-submit" type="submit" disabled={loading}>{loading ? <><span className="auth-spinner"></span> Please wait…</> : <>{isRegister?"Create account":"Sign in"} <span>→</span></>}</button>
        </form>
        <div className="auth-switch">{isRegister ? <>Already have an account? <Link href="/login">Sign in</Link></> : <>New to WAT English Quest? <Link href="/register">Create an account</Link></>}</div>
        <div className="auth-divider"><span></span><small>OR CONTINUE WITH</small><span></span></div>
        <button className="auth-google" type="button" onClick={signInGoogle} disabled={googleLoading}><GoogleMark/>{googleLoading?"Connecting to Google…":"Continue with Google"}</button>
        <p className="auth-legal">By continuing, you agree to use WAT English Quest as a learning resource. Your account information is handled securely.</p>
      </div>
      <footer className="auth-bottom"><Link href="/">← Back to homepage</Link><span>© {new Date().getFullYear()} WAT English Quest</span></footer>
    </section>
  </main>;
}
