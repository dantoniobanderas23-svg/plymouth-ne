import React, { useEffect, useRef, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { isAccessDisabled, isAdministrator } from "@/lib/adminAccess";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
  </div>
);

export function staffLevel(user) {
  return user?.staff_level || user?.data?.staff_level || null;
}

export function isStaff(user) {
  const level = staffLevel(user);
  return isAdministrator(user) || level === "editor" || level === "administrator";
}

export default function RequireStaff() {
  const { user, isAuthenticated, isLoadingAuth, authChecked, checkUserAuth } = useAuth();
  const [claiming, setClaiming] = useState(false);
  const [verifiedLevel, setVerifiedLevel] = useState(null);
  const attempted = useRef(false);

  // A newly invited employee signs in before their permission is applied; claim it here.
  // The server also confirms the level, so access never depends on the shape of the user object.
  useEffect(() => {
    if (!authChecked || !isAuthenticated || !user) return;
    if (isAdministrator(user) || isAccessDisabled(user) || attempted.current) return;
    attempted.current = true;
    setClaiming(true);
    base44.functions
      .invoke("claimStaffAccess", {})
      .then((res) => {
        setVerifiedLevel(res.data?.level || null);
        if (res.data?.claimed) checkUserAuth();
      })
      .catch(() => setVerifiedLevel(null))
      .finally(() => setClaiming(false));
  }, [authChecked, isAuthenticated, user, checkUserAuth]);

  if (isLoadingAuth || !authChecked || claiming) return <Loading />;
  if (!isAuthenticated) return <Navigate to="/admin" replace />;

  const allowed =
    isAdministrator(user) ||
    isStaff(user) ||
    verifiedLevel === "editor" ||
    verifiedLevel === "administrator";

  if (isAccessDisabled(user) || !allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#1e3a5f]/10 p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[#1e3a5f]/8 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={22} className="text-[#1e3a5f]" />
          </div>
          <h1 className="font-heading text-xl font-bold text-[#1e3a5f] mb-2">Access not available</h1>
          <p className="text-sm text-[#1e3a5f]/55 leading-relaxed mb-6">
            {isAccessDisabled(user)
              ? "Your dashboard access has been disabled. Contact a village administrator if you need it restored."
              : "This account does not have staff access to the village dashboard. Ask an administrator to invite you."}
          </p>
          <Button variant="outline" onClick={() => base44.auth.logout("/admin")}>
            Sign out
          </Button>
        </div>
      </div>
    );
  }

  return <Outlet />;
}