const http = require('http');

const server = http.createServer((req, res) => {
  res.end("Hello from OpenShift CI/CD ");
});

server.listen(8080);
