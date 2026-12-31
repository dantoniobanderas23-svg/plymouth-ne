import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { isAdministrator } from "@/lib/adminAccess";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, UserPlus, ShieldCheck, UserX, UserCheck, ShieldAlert } from "lucide-react";

function levelOf(user) {
  const level = user.staff_level || user.data?.staff_level;
  if (user.role === "admin" || level === "administrator") return "administrator";
  return "editor";
}

export default function AdminEmployees() {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [invites, setInvites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState("editor");
  const [inviting, setInviting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const admin = isAdministrator(currentUser);

  const load = async () => {
    setLoading(true);
    try {
      const [data, invitePage] = await Promise.all([
        base44.entities.User.list(),
        base44.entities.StaffInvite.filter({ status: "pending" }, { sort: "-created_date", limit: 50 }),
      ]);
      setUsers(Array.isArray(data) ? data : data?.items || []);
      setInvites(invitePage.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (admin) load();
    else setLoading(false);
  }, [admin]);

  const call = async (payload) => {
    const res = await base44.functions.invoke("manageStaff", payload);
    if (res.data?.error) throw new Error(res.data.error);
    return res.data;
  };

  const invite = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) return setError("Enter a valid email address.");
    setInviting(true);
    try {
      await call({ action: "invite", email: email.trim(), level });
      toast({
        title: "Invitation sent",
        description: `${email.trim()} will become an ${level} when they accept and sign in.`,
      });
      setEmail("");
      setLevel("editor");
      await load();
    } catch (err) {
      setError(err.message || "Could not send the invitation.");
    } finally {
      setInviting(false);
    }
  };

  const cancelInvite = async (invite) => {
    setBusyId(invite.id);
    try {
      await call({ action: "cancelInvite", inviteId: invite.id });
      toast({ title: "Invitation removed", description: `${invite.email} will not be granted dashboard access.` });
      await load();
    } catch (err) {
      toast({ title: "Could not remove invitation", description: err.message, variant: "destructive" });
    } finally {
      setBusyId(null);
    }
  };

  const changeLevel = async (target, nextLevel) => {
    setBusyId(target.id);
    try {
      await call({ action: "updateLevel", userId: target.id, level: nextLevel });
      toast({ title: "Permission updated", description: `${target.email} is now an ${nextLevel}.` });
      await load();
    } catch (err) {
      toast({ title: "Could not update permission", description: err.message, variant: "destructive" });
    } finally {
      setBusyId(null);
    }
  };

  const toggleAccess = async (target) => {
    const disabled = Boolean(target.access_disabled);
    setBusyId(target.id);
    try {
      await call({ action: "setDisabled", userId: target.id, disabled: !disabled });
      toast({
        title: disabled ? "Access restored" : "Access disabled",
        description: disabled ? `${target.email} can use the dashboard again.` : `${target.email} can no longer open the dashboard.`,
      });
      await load();
    } catch (err) {
      toast({ title: "Could not change access", description: err.message, variant: "destructive" });
    } finally {
      setBusyId(null);
    }
  };

  if (!admin) {
    return (
      <div className="max-w-lg bg-white rounded-2xl border border-[#1e3a5f]/8 p-8 text-center">
        <ShieldAlert size={28} className="mx-auto text-[#1e3a5f]/30 mb-3" />
        <h1 className="font-heading text-xl font-bold text-[#1e3a5f] mb-2">Administrators only</h1>
        <p className="text-sm text-[#1e3a5f]/55">
          Employee accounts can only be managed by a village administrator.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">Employees</h1>
        <p className="text-[#1e3a5f]/55 mt-1 max-w-2xl">
          Invite village staff and choose what they can do. Administrators manage accounts and all content;
          editors manage website content only.
        </p>
      </div>

      <section className="bg-white rounded-2xl border border-[#1e3a5f]/8 p-6 mb-8">
        <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <UserPlus size={18} className="text-[#2563eb]" />
          Invite an employee
        </h2>
        <form onSubmit={invite} className="grid sm:grid-cols-[1fr_180px_auto] gap-3 items-end">
          <div className="space-y-2">
            <Label htmlFor="invite-email">Email address</Label>
            <Input
              id="invite-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="clerk@plymouthne.gov"
            />
          </div>
          <div className="space-y-2">
            <Label>Permission</Label>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="administrator">Administrator</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" disabled={inviting} className="h-10">
            {inviting && <Loader2 size={16} className="mr-2 animate-spin" />}
            Send invite
          </Button>
        </form>
        {error && <p className="mt-3 text-sm text-red-700 bg-red-50 rounded-lg p-3">{error}</p>}
        <p className="mt-3 text-xs text-[#1e3a5f]/40">
          They will receive an email with a link to set their own password.
        </p>
      </section>

      {invites.length > 0 && (
        <section className="mb-8">
          <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-3">Pending invitations</h2>
          <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
            {invites.map((invite) => (
              <div key={invite.id} className="flex items-center gap-3 p-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1e3a5f] truncate">{invite.email}</p>
                  <p className="text-xs text-[#1e3a5f]/45 capitalize">{invite.level} · awaiting sign-in</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => cancelInvite(invite)}
                  disabled={busyId === invite.id}
                  className="text-red-600 hover:text-red-700 flex-shrink-0"
                >
                  {busyId === invite.id ? <Loader2 size={15} className="animate-spin" /> : "Cancel"}
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-3">Staff accounts</h2>
        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-white border border-[#1e3a5f]/6 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
            {users.map((u) => {
              const isSelf = u.id === currentUser?.id;
              const disabled = Boolean(u.access_disabled);
              const uLevel = levelOf(u);
              return (
                <div key={u.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-[#1e3a5f]">{u.full_name || u.email}</span>
                      {isSelf && (
                        <span className="text-[10px] uppercase tracking-wide text-[#1e3a5f]/40">You</span>
                      )}
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full border ${
                          uLevel === "administrator"
                            ? "bg-[#1e3a5f]/8 text-[#1e3a5f] border-[#1e3a5f]/15"
                            : "bg-[#2563eb]/10 text-[#1d4ed8] border-[#2563eb]/20"
                        }`}
                      >
                        {uLevel}
                      </span>
                      {disabled && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full border bg-red-50 text-red-700 border-red-200">
                          Disabled
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#1e3a5f]/45 mt-1 break-all">{u.email}</p>
                  </div>
                  {!isSelf && (
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Select
                        value={uLevel}
                        onValueChange={(v) => changeLevel(u, v)}
                        disabled={busyId === u.id || disabled}
                      >
                        <SelectTrigger className="h-9 w-[140px] text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="editor">Editor</SelectItem>
                          <SelectItem value="administrator">Administrator</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAccess(u)}
                        disabled={busyId === u.id}
                        className={disabled ? "" : "text-red-600 hover:text-red-700"}
                      >
                        {busyId === u.id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : disabled ? (
                          <>
                            <UserCheck size={15} className="mr-1.5" />
                            Restore
                          </>
                        ) : (
                          <>
                            <UserX size={15} className="mr-1.5" />
                            Disable
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-4 text-xs text-[#1e3a5f]/40 flex items-center gap-1.5">
          <ShieldCheck size={13} />
          Disabling an account blocks the dashboard but keeps the employee's record and content history.
        </p>
      </section>
    </div>
  );
}