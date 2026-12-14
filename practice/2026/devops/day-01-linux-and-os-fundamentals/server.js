const http = require("node:http");

const port = Number(process.env.PORT || 3000);
const server = http.createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  response.end("Day 1 practice server is running\n");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Listening at http://127.0.0.1:${port} (PID ${process.pid})`);
});
