import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Administrator-only staff management: invite employees, change their permission level,
// and disable or restore access. Permission fields live on the User record and are locked
// to administrators, so only server-side code can set them.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const caller = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!caller) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (caller.role !== 'admin') return Response.json({ error: 'Administrators only' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const { action } = body;
    if (!action) return Response.json({ error: 'action is required' }, { status: 400 });

    const levels = ['administrator', 'editor'];

    if (action === 'invite') {
      const email = String(body.email || '').trim().toLowerCase();
      const level = body.level;
      if (!email.includes('@')) return Response.json({ error: 'Enter a valid email address' }, { status: 400 });
      if (!levels.includes(level)) return Response.json({ error: 'Choose a permission level' }, { status: 400 });

      // The account itself is only created when the employee accepts, so the granted
      // permission is recorded here and applied by claimStaffAccess on their first sign-in.
      const existing = await base44.asServiceRole.entities.StaffInvite.filter({ email, status: 'pending' });
      if (existing.items && existing.items.length > 0) {
        await base44.asServiceRole.entities.StaffInvite.update(existing.items[0].id, { level });
      } else {
        await base44.asServiceRole.entities.StaffInvite.create({ email, level, status: 'pending' });
      }

      await base44.users.inviteUser(email, level === 'administrator' ? 'admin' : 'user');
      return Response.json({ success: true, email, level });
    }

    if (action === 'cancelInvite') {
      const inviteId = body.inviteId;
      if (!inviteId) return Response.json({ error: 'inviteId is required' }, { status: 400 });
      await base44.asServiceRole.entities.StaffInvite.delete(inviteId);
      return Response.json({ success: true });
    }

    if (action === 'updateLevel' || action === 'setDisabled') {
      const userId = body.userId;
      if (!userId) return Response.json({ error: 'userId is required' }, { status: 400 });
      const target = await base44.asServiceRole.entities.User.get(userId).catch((e) => (e.status === 404 ? null : Promise.reject(e)));
      if (!target) return Response.json({ error: 'Employee not found' }, { status: 404 });
      if (target.id === caller.id) return Response.json({ error: 'You cannot change your own access' }, { status: 400 });

      if (action === 'updateLevel') {
        const level = body.level;
        if (!levels.includes(level)) return Response.json({ error: 'Choose a permission level' }, { status: 400 });
        await base44.asServiceRole.entities.User.update(userId, {
          staff_level: level,
          role: level === 'administrator' ? 'admin' : 'user',
        });
        return Response.json({ success: true });
      }

      await base44.asServiceRole.entities.User.update(userId, { access_disabled: Boolean(body.disabled) });
      return Response.json({ success: true });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}