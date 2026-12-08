"use client";

import { useEffect, useMemo, useState } from "react";

type AccountRole = "learner" | "staff" | "developer";
type Account = {
  user_id: string;
  email: string | null;
  username: string | null;
  display_name: string | null;
  role: AccountRole;
  created_at: string;
};

const roleInfo: Record<AccountRole, { label: string; description: string }> = {
  developer: { label: "Developer", description: "Full access · Manage accounts and roles" },
  staff: { label: "Staff", description: "Manage learning content and course operations" },
  learner: { label: "Learner", description: "Access lessons, practice and personal progress" },
};

export default function RoleManagementPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [drafts, setDrafts] = useState<Record<string, AccountRole>>({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [forbidden, setForbidden] = useState(false);

  async function loadAccounts() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/accounts", { cache: "no-store" });
      const result = await response.json();
      if (response.status === 403) {
        setForbidden(true);
        return;
      }
      if (!response.ok) throw new Error(result.error || "Unable to load accounts.");
      setAccounts(result.accounts ?? []);
      setDrafts({});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load accounts.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/admin/accounts", { cache: "no-store" })
      .then(async (response) => ({ response, result: await response.json() }))
      .then(({ response, result }) => {
        if (!active) return;
        if (response.status === 403) setForbidden(true);
        else if (!response.ok) setError(result.error || "Unable to load accounts.");
        else setAccounts(result.accounts ?? []);
      })
      .catch(() => { if (active) setError("Unable to load accounts."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredAccounts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return accounts;
    return accounts.filter((account) =>
      [account.username, account.display_name, account.email]
        .some((value) => value?.toLowerCase().includes(term)),
    );
  }, [accounts, search]);

  async function saveRole(account: Account) {
    const role = drafts[account.user_id];
    if (!role || role === account.role) return;
    if (role === "developer" && !window.confirm("Promote this account to Developer? Developer has the highest access level.")) return;
    if (account.role === "developer" && role !== "developer"
      && !window.confirm("Change this Developer to a lower role? Make sure another Developer account remains.")) return;

    setSaving(account.user_id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: account.user_id, role }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to update role.");
      setNotice(`Role updated: ${account.username || account.email || "Account"} is now ${roleInfo[role].label}.`);
      await loadAccounts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update role.");
    } finally {
      setSaving(null);
    }
  }

  const counts = {
    developer: accounts.filter((account) => account.role === "developer").length,
    staff: accounts.filter((account) => account.role === "staff").length,
    learner: accounts.filter((account) => account.role === "learner").length,
  };

  if (forbidden) {
    return <main className="role-admin-shell"><section className="role-admin-card role-admin-denied">
      <span className="role-admin-kicker">RESTRICTED AREA</span>
      <h1>Developer access required</h1>
      <p>This page is available to Developer accounts only.</p>
      <a className="role-admin-secondary" href="/learn">Back to learning dashboard</a>
    </section></main>;
  }

  return (
    <main className="role-admin-shell">
      <header className="role-admin-header">
        <a className="role-admin-back" href="/learn">← Learning dashboard</a>
        <span className="role-admin-kicker">SYSTEM CONTROL · ACCESS MANAGEMENT</span>
        <h1>Role Management</h1>
        <p>Manage account access across WAT English Quest. Developer has the highest permission level.</p>
      </header>

      <section className="role-admin-role-grid" aria-label="Role hierarchy">
        {(["developer", "staff", "learner"] as AccountRole[]).map((role, index) => (
          <article className={`role-admin-role-card role-${role}`} key={role}>
            <div className="role-admin-role-top"><span>0{index + 1} / ACCESS LEVEL</span><strong>{counts[role]}</strong></div>
            <h2>{roleInfo[role].label}</h2>
            <p>{roleInfo[role].description}</p>
            {role === "developer" && <span className="role-admin-top-role">HIGHEST ACCESS</span>}
          </article>
        ))}
      </section>

      <section className="role-admin-card">
        <div className="role-admin-section-head">
          <div><span className="role-admin-kicker">ACCOUNT DIRECTORY</span><h2>Manage accounts</h2><p>Search by username, display name or email, then save the new role.</p></div>
          <button className="role-admin-refresh" onClick={() => void loadAccounts()} disabled={loading}>↻ Refresh</button>
        </div>
        <label className="role-admin-search">
          <span>⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search username, name or email..." />
        </label>

        {error && <p className="role-admin-message error" role="alert">{error}</p>}
        {notice && <p className="role-admin-message success" role="status">{notice}</p>}

        {loading ? <div className="role-admin-empty">Loading accounts…</div> : filteredAccounts.length === 0 ? (
          <div className="role-admin-empty">{accounts.length ? "No accounts match your search." : "No registered accounts found."}</div>
        ) : (
          <div className="role-admin-table-wrap">
            <table className="role-admin-table">
              <thead><tr><th>Account</th><th>Email</th><th>Current role</th><th>Assign role</th><th /></tr></thead>
              <tbody>
                {filteredAccounts.map((account) => {
                  const selectedRole = drafts[account.user_id] ?? account.role;
                  const changed = selectedRole !== account.role;
                  return <tr key={account.user_id}>
                    <td><div className="role-admin-identity"><span className="role-admin-avatar">{(account.display_name || account.username || account.email || "U").slice(0, 1).toUpperCase()}</span><span><strong>{account.display_name || account.username || "Unnamed account"}</strong><small>@{account.username || "no-username"}</small></span></div></td>
                    <td className="role-admin-email">{account.email || "—"}</td>
                    <td><span className={`role-admin-badge role-badge-${account.role}`}>{roleInfo[account.role].label}</span></td>
                    <td><select aria-label={`Assign role for ${account.username || account.email || "account"}`} value={selectedRole} onChange={(event) => setDrafts((current) => ({ ...current, [account.user_id]: event.target.value as AccountRole }))}>
                      <option value="learner">Learner</option><option value="staff">Staff</option><option value="developer">Developer</option>
                    </select></td>
                    <td><button className="role-admin-save" disabled={!changed || saving === account.user_id} onClick={() => void saveRole(account)}>{saving === account.user_id ? "Saving…" : "Save"}</button></td>
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer className="role-admin-footer">Role changes are protected by database-level permission checks. The last Developer account cannot be demoted.</footer>
    </main>
  );
}
