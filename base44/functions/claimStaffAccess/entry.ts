import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Applies the permission an administrator granted when inviting this employee.
// Safe to call by any signed-in user: access is only granted when their own email
// matches a pending invitation an administrator created.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    if (user.role === 'admin') return Response.json({ claimed: false, level: 'administrator' });
    if (user.staff_level) return Response.json({ claimed: false, level: user.staff_level });

    const email = String(user.email || '').trim().toLowerCase();
    if (!email) return Response.json({ claimed: false });

    const invites = await base44.asServiceRole.entities.StaffInvite.filter({ email, status: 'pending' });
    if (!invites.items || invites.items.length === 0) return Response.json({ claimed: false });

    const invite = invites.items[0];
    await base44.asServiceRole.entities.User.update(user.id, {
      staff_level: invite.level,
      role: invite.level === 'administrator' ? 'admin' : 'user',
    });
    await base44.asServiceRole.entities.StaffInvite.update(invite.id, { status: 'claimed' });

    return Response.json({ claimed: true, level: invite.level });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}