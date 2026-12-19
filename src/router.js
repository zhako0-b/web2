const { sendJson, HttpError } = require('./utils');
const handlers = require('./handlers');

const routes = [
  { pattern: /^\/$/, methods: { GET: handlers.getInfo } },
  {
    pattern: /^\/api\/books$/,
    methods: { GET: handlers.listBooks, POST: handlers.createBook },
  },
  {
    pattern: /^\/api\/books\/([^/]+)$/,
    methods: {
      GET: handlers.getBook,
      PUT: handlers.replaceBook,
      PATCH: handlers.patchBook,
      DELETE: handlers.deleteBook,
    },
  },
];

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;

  for (const { pattern, methods } of routes) {
    const match = pathname.match(pattern);
    if (!match) continue;

    const handler = methods[req.method];
    if (!handler) {
      sendJson(
        res,
        405,
        { error: { status: 405, message: 'Method not allowed' } },
        { Allow: Object.keys(methods).join(', ') },
      );
      return;
    }
    await handler(req, res, { url, id: match[1] });
    return;
  }

  throw new HttpError(404, 'Route not found');
}

module.exports = { route };