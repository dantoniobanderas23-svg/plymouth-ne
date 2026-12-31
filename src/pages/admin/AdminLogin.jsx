import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { loginWithMfa } from "@/lib/authMfa";
import MfaFlow from "@/components/MfaFlow";
import { MfaScreen } from "@/components/MfaParts";
import { useAuth } from "@/lib/AuthContext";
import { isAccessDisabled } from "@/lib/adminAccess";
import { isStaff } from "@/components/admin/RequireStaff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";
import { Loader2, Lock, Mail, ShieldCheck, LogIn } from "lucide-react";

const LOGO = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/b5283448f_ChatGPTImageJul10202603_42_35PM.png";

export default function AdminLogin() {
  const { user, isAuthenticated, isLoadingAuth, authChecked } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [challenge, setChallenge] = useState(null);
  const [checkingAccess, setCheckingAccess] = useState(false);

  // An invited employee may already be signed in; apply their pending permission and continue.
  useEffect(() => {
    if (isLoadingAuth || !authChecked || !isAuthenticated || !user) return;
    if (isStaff(user) || isAccessDisabled(user)) return;
    let active = true;
    setCheckingAccess(true);
    base44.functions
      .invoke("claimStaffAccess", {})
      .then((res) => {
        if (!active) return;
        const level = res.data?.level;
        if (res.data?.claimed || level === "editor" || level === "administrator") {
          window.location.href = "/admin/dashboard";
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingAccess(false);
      });
    return () => {
      active = false;
    };
  }, [isLoadingAuth, authChecked, isAuthenticated, user]);

  if (challenge) {
    return (
      <MfaScreen>
        <MfaFlow challenge={challenge} returnTo="/admin/dashboard" />
      </MfaScreen>
    );
  }

  if (!isLoadingAuth && authChecked && isAuthenticated && isStaff(user) && !isAccessDisabled(user)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await loginWithMfa(email.trim(), password);
      if (result.mfa_required) {
        setChallenge(result);
        return;
      }
      await base44.functions.invoke("claimStaffAccess", {}).catch(() => {});
      window.location.href = "/admin/dashboard";
    } catch (err) {
      setError(err.message || "Incorrect email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <div className="lg:w-[46%] bg-[#1e3a5f] text-[#F8FAFC] relative overflow-hidden flex flex-col justify-between px-[8vw] lg:px-12 py-10 lg:py-14">
        <div className="plat-grid absolute inset-0 pointer-events-none opacity-40" />
        <div className="relative">
          <Link to="/" className="flex items-center gap-3">
            <img src={LOGO} alt="Village of Plymouth" className="w-12 h-12 object-contain" />
            <div className="leading-tight">
              <span className="font-heading font-semibold block">Village of Plymouth</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#F8FAFC]/50">Nebraska · 68424</span>
            </div>
          </Link>

          <div className="mt-10 lg:mt-24 max-w-sm">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563eb] block mb-3">
              Staff Dashboard
            </span>
            <h1 className="font-heading text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Manage village business, simply.
            </h1>
            <p className="text-[#F8FAFC]/60 leading-relaxed">
              Publish agendas, minutes, events, and job openings. What you publish here appears on the
              public website immediately.
            </p>
          </div>
        </div>

        <div className="relative mt-10 flex items-center gap-2 text-xs text-[#F8FAFC]/40">
          <ShieldCheck size={14} />
          Authorized village employees only
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-bold text-[#1e3a5f]">Staff sign in</h2>
            <p className="text-sm text-[#1e3a5f]/55 mt-1">
              Use the email address the village invited you with.
            </p>
          </div>

          {isAuthenticated && !isStaff(user) && !checkingAccess && (
            <div className="mb-5 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
              This account does not have dashboard access. Ask a village administrator for an invitation, or{" "}
              <button className="underline font-medium" onClick={() => base44.auth.logout("/admin")}>
                sign out
              </button>
              .
            </div>
          )}

          {error && <div className="mb-5 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1e3a5f]/35" />
                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@plymouthne.gov"
                  className="pl-10 h-12"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="admin-password">Password</Label>
                <Link to="/forgot-password" className="text-xs text-[#2563eb] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1e3a5f]/35" />
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10 h-12"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign in
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#1e3a5f]/10">
            <Link to="/" className="text-sm text-[#1e3a5f]/50 hover:text-[#1e3a5f] transition-colors">
              ← Back to the village website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}