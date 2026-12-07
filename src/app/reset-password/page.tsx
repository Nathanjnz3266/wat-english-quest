"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [recovery, setRecovery] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    createClient().auth.getSession().then(({ data }) => {
      if (active && data.session) setRecovery(true);
    });
    return () => { active = false; };
  }, []);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (error) throw error;
      setMessage("If an account exists for this email, a password reset link has been sent.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send reset email.");
    } finally { setBusy(false); }
  }

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    if (password !== confirm) { setError("Passwords do not match."); return; }
    if (password.length < 8) { setError("Use at least 8 characters."); return; }
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setMessage("Password updated successfully. You can now sign in.");
      setRecovery(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update password.");
    } finally { setBusy(false); }
  }

  return <main className="auth-page">
    <aside className="auth-story"><Link href="/" className="landing-brand auth-brand"><span className="brand-symbol">WQ</span><span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span></Link><div className="auth-story-content"><span className="section-eyebrow">ACCOUNT RECOVERY</span><h1>A fresh<br/><em>start.</em></h1><p>Reset your password securely and get back to your learning journey.</p></div></aside>
    <section className="auth-main"><div className="auth-mobile-brand"><Link href="/" className="landing-brand"><span className="brand-symbol">WQ</span><span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span></Link></div>
      <div className="auth-form-wrap"><div className="auth-heading"><span className="section-eyebrow">ACCOUNT RECOVERY</span><h2>{recovery ? "Choose a new password" : "Forgot your password?"}</h2><p>{recovery ? "Create a new password for your account." : "Enter your account email and we’ll send you a reset link."}</p></div>
        <form className="auth-form" onSubmit={recovery ? update : send}>
          {recovery ? <><label className="auth-field"><span>New password</span><input type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label><label className="auth-field"><span>Confirm new password</span><input type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Enter it again"/></label></> : <label className="auth-field"><span>Email address</span><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>}
          {error && <p className="auth-message error" role="alert">{error}</p>}{message && <p className="auth-message success" role="status">{message}</p>}
          <button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : recovery ? "Update password" : "Send reset link"} <span>→</span></button>
        </form><div className="auth-switch"><Link href="/login">Back to sign in</Link></div>
      </div>
    </section>
  </main>;
}
