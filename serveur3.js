const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    fs.readFile("message.txt", "utf8", (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Erreur de lecture");
            return;
        }

        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <html>
                <body>
                    <h1>Page générée par Node.js</h1>
                    <p>${data}</p>
                    <footer>TP NodeJS</footer>
                </body>
            </html>
        `);
    });
});

server.listen(8080, () => {
    console.log("Serveur HTML sur http://localhost:8080");
});
