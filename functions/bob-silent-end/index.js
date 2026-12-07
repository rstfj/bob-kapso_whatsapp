async function handler(request, env) {
  return Response.json({ vars: { bob_silent: true } });
}
