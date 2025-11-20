const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Bonjour");
});

server.listen(8080, () => {
    console.log("Serveur en écoute sur http://localhost:8080");
});
