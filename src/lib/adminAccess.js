export function isAdministrator(user) {
  return user?.role === "admin";
}

export function isAccessDisabled(user) {
  if (!user) return false;
  return Boolean(user.access_disabled ?? user.data?.access_disabled);
}

export function displayName(user) {
  return user?.full_name || user?.email || "Village staff";
}