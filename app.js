const http = require('http');

const server = http.createServer((req, res) => {
    res.wrt("Hello from Node.js inside Docker");
    res.end();
});
server.listen(3000)