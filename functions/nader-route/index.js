async function handler(request, env) {
  const body = await request.json();
  const vars = body.execution_context?.vars || body.vars || {};
  return Response.json({next_edge: vars.bob_silent === true ? 'silent' : vars.needs_nader === false && vars.reply ? 'reply' : 'handoff'});
}
