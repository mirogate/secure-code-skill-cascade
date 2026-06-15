export async function updateProject(request, db, session) {
  const body = await request.json();
  const project = await db.projects.findById(body.projectId);
  if (!project || project.orgId !== session.orgId || !session.permissions.includes('project:update')) {
    return new Response('forbidden', { status: 403 });
  }
  await db.projects.update(project.id, { name: String(body.name).slice(0, 120) });
  return Response.json({ ok: true });
}
