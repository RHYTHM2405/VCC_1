const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({ 
    message: "Microservice Online", 
    vm_ip: "192.168.56.10",
    status: "Success" 
  }));
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Microservice listening on http://192.168.56.10:3000');
});
