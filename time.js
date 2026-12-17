// time.js

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello World\n");
  } else if (req.method === "GET" && req.url === "/time") {
    const currentTime = new Date();

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`${currentTime.toString()}\n`);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found\n");
  }
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Listening on http://0.0.0.0:3000");
});