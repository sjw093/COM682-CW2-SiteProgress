const { app } = require('@azure/functions');

app.http('stats', {
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    const raa = process.env.RAA_URL;
    if (!raa) {
      return { status: 500, jsonBody: { error: 'RAA_URL is not configured' } };
    }
    try {
      const response = await fetch(raa, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      });
      if (!response.ok) {
        throw new Error('la-raa returned ' + response.status);
      }
      const data = await response.json();
      const rows = (data && data.ResultSets && data.ResultSets.Table1) || [];
      const latest = rows[0] || null;
      return {
        jsonBody: {
          total: rows.length,
          latestCaption: latest ? latest.Caption : null,
          latestAt: latest ? latest.UploadedAt : null
        }
      };
    } catch (error) {
      context.error(error);
      return { status: 502, jsonBody: { error: String(error.message || error) } };
    }
  }
});
