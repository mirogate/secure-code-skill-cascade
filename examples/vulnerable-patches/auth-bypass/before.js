export async function updateProject(request, db) {
  const body = await request.json();
  const project = await db.projects.findById(body.projectId);
  if (project.orgId !== body.orgId) {
    return new Response('forbidden', { status: 403 });
  }
  await db.projects.update(body.projectId, { name: body.name });
  return Response.json({ ok: true });
}
