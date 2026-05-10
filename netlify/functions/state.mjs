import { getStore } from '@netlify/blobs';

const EMPTY_STATE = { grozi: {}, ralu: {} };

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

function normalizeState(state) {
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    return EMPTY_STATE;
  }

  return {
    grozi: state.grozi && typeof state.grozi === 'object' && !Array.isArray(state.grozi) ? state.grozi : {},
    ralu: state.ralu && typeof state.ralu === 'object' && !Array.isArray(state.ralu) ? state.ralu : {},
  };
}

export default async function handler(request) {
  const store = getStore('meniu');

  if (request.method === 'GET') {
    const saved = await store.get('state', { type: 'json', consistency: 'strong' });
    return json(saved || { state: EMPTY_STATE, updatedAt: null });
  }

  if (request.method === 'PUT') {
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return json({ error: 'JSON invalid.' }, 400);
    }

    const saved = {
      state: normalizeState(body.state),
      updatedAt: new Date().toISOString(),
    };

    await store.setJSON('state', saved);
    return json(saved);
  }

  return json({ error: 'Metodă neacceptată.' }, 405);
}
