import { Hono } from 'hono';
import { Env, SessionContext } from '../types';
import {
  getClientIpHash,
  getSessionContext,
  randomHex,
  sanitizeFilename,
  validateUploadedBytes,
  verifyCsrf,
  writeAuditLog
} from '../services/security';

type AppCtx = { Bindings: Env; Variables: { session: SessionContext } };

export const teamRoutes = new Hono<AppCtx>();

teamRoutes.use('/api/team/*', async (c, next) => {
  const session = await getSessionContext(c);
  if (!session) return c.json({ ok: false, error: 'Unauthorized' }, 401);
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);
  c.set('session', session);
  await next();
});

teamRoutes.get('/api/team/tasks', async (c) => {
  const session = c.get('session');
  const tasks = await c.env.DB.prepare(
    `SELECT t.*, p.title AS project_title, p.client_name, p.service_name, p.brief AS project_brief
     FROM tasks t
     JOIN projects p ON p.id = t.project_id
     WHERE t.assigned_to = ?
     ORDER BY t.updated_at DESC`
  ).bind(session.user.id).all();

  const deliverables = await c.env.DB.prepare(
    `SELECT d.* FROM task_deliverables d
     JOIN tasks t ON t.id = d.task_id
     WHERE t.assigned_to = ?
     ORDER BY d.created_at DESC`
  ).bind(session.user.id).all();

  return c.json({
    ok: true,
    tasks: tasks.results || [],
    deliverables: deliverables.results || []
  });
});

teamRoutes.patch('/api/team/tasks/:id', async (c) => {
  const session = c.get('session');
  const id = c.req.param('id');
  const task = await c.env.DB.prepare('SELECT id, assigned_to, title, status FROM tasks WHERE id = ?')
    .bind(id)
    .first<{ id: string; assigned_to: string; title: string; status: string }>();

  if (!task) return c.json({ ok: false, error: 'Task not found' }, 404);
  if (task.assigned_to !== session.user.id) {
    return c.json({ ok: false, error: 'Forbidden: You can only update tasks assigned to you.' }, 403);
  }

  const body = (await c.req.json().catch(() => ({}))) as { status?: string };
  const allowedStatuses = new Set(['todo', 'in_progress', 'submitted']);
  if (!body.status || !allowedStatuses.has(body.status)) {
    return c.json({ ok: false, error: 'Invalid status transition.' }, 400);
  }

  const now = new Date().toISOString();
  await c.env.DB.prepare('UPDATE tasks SET status = ?, updated_at = ? WHERE id = ?').bind(body.status, now, id).run();

  if (body.status === 'submitted') {
    const owners = await c.env.DB.prepare('SELECT id FROM users WHERE is_owner = 1 AND is_active = 1').all<{ id: string }>();
    for (const o of owners.results || []) {
      await c.env.DB.prepare(
        `INSERT INTO notifications (id, user_id, title, body, link_url, is_read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)`
      ).bind(
        randomHex(12),
        o.id,
        `Deliverable Submitted: ${task.title}`,
        `${session.user.name} (${session.user.role}) submitted this task for review.`,
        c.env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k',
        now
      ).run();
    }
  }

  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'team_task_updated', 'task', id, { status: body.status }, ipHash);

  return c.json({ ok: true });
});

teamRoutes.post('/api/team/tasks/:id/deliverables', async (c) => {
  const session = c.get('session');
  const taskId = c.req.param('id');
  const task = await c.env.DB.prepare('SELECT id, assigned_to, title FROM tasks WHERE id = ?')
    .bind(taskId)
    .first<{ id: string; assigned_to: string; title: string }>();

  if (!task) return c.json({ ok: false, error: 'Task not found' }, 404);
  if (task.assigned_to !== session.user.id) {
    return c.json({ ok: false, error: 'Forbidden: Task is not assigned to you.' }, 403);
  }

  const fd = await c.req.formData().catch(() => null);
  if (!fd) return c.json({ ok: false, error: 'Multipart form-data required.' }, 400);
  const file = fd.get('file') as File | null;
  const notes = String(fd.get('notes') || '').trim().slice(0, 1000);
  if (!file) return c.json({ ok: false, error: 'Deliverable file is required.' }, 400);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const check = validateUploadedBytes(file.type, bytes, 15 * 1024 * 1024);
  if (!check.ok) return c.json({ ok: false, error: check.error }, 400);

  const id = `del_${randomHex(8)}`;
  const safeName = sanitizeFilename(file.name || `deliverable.${check.ext || 'bin'}`);
  const r2Key = `deliverables/${taskId}/${id}_${safeName}`;
  await c.env.MEDIA.put(r2Key, bytes, { httpMetadata: { contentType: file.type } });

  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO task_deliverables (id, task_id, uploaded_by, r2_key, filename, mime_type, size_bytes, notes, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(id, taskId, session.user.id, r2Key, safeName, file.type, bytes.byteLength, notes, now).run();

  await writeAuditLog(c.env, session.user.id, session.user.email, 'deliverable_uploaded', 'task_deliverable', id, { taskId, safeName });
  return c.json({ ok: true, id, filename: safeName });
});

teamRoutes.get('/api/team/deliverables/:id/download', async (c) => {
  const session = c.get('session');
  const id = c.req.param('id');
  const del = await c.env.DB.prepare(
    `SELECT d.r2_key, d.filename, t.assigned_to
     FROM task_deliverables d JOIN tasks t ON t.id = d.task_id WHERE d.id = ?`
  ).bind(id).first<{ r2_key: string; filename: string; assigned_to: string }>();

  if (!del) return c.text('Not found', 404);
  if (del.assigned_to !== session.user.id && session.user.is_owner !== 1) {
    return c.text('Forbidden', 403);
  }
  const obj = await c.env.MEDIA.get(del.r2_key);
  if (!obj) return c.text('File missing from R2', 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Content-Disposition', `attachment; filename="${sanitizeFilename(del.filename)}"`);
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(obj.body, { headers });
});

teamRoutes.get('/api/team/notifications', async (c) => {
  const session = c.get('session');
  const rows = await c.env.DB.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50')
    .bind(session.user.id)
    .all();
  return c.json({ ok: true, notifications: rows.results || [] });
});

teamRoutes.post('/api/team/notifications/read', async (c) => {
  const session = c.get('session');
  await c.env.DB.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').bind(session.user.id).run();
  return c.json({ ok: true });
});
