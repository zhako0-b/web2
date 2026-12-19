const http = require('http');
const { route } = require('./router');
const { sendJson, HttpError } = require('./utils');

const PORT = process.env.PORT || 3000;

function handleError(err, res) {
  if (res.headersSent) {
    res.end();
    return;
  }
  if (err instanceof HttpError) {
    const error = { status: err.status, message: err.message };
    if (err.details) error.details = err.details;
    sendJson(res, err.status, { error });
    return;
  }
  console.error(err);
  sendJson(res, 500, { error: { status: 500, message: 'Internal server error' } });
}

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`,
    );
  });

  try {
    await route(req, res);
  } catch (err) {
    handleError(err, res);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});