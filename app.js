
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Hello Zorif Sir! CI/CD Automation is Working!</h1>
        <p>Version 5 deployed automatically by Jenkins.</p>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
