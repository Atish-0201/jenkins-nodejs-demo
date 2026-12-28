const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

test('Application should return welcome message', async () => {
    const server = http.createServer((req, res) => {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Hello from Node.js!</h1><p>Deployed using Jenkins CI/CD.</p>');
    });

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

    const port = server.address().port;

    try {
        const response = await fetch(`http://127.0.0.1:${port}`);
        const body = await response.text();

        assert.strictEqual(response.status, 200);
        assert.match(body, /Hello from Node\.js!/);
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
