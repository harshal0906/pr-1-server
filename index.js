const http = require("http");
const fs = require("fs");

const PORT = 5500;

const server = http.createServer((req, res) => {

    let log = `${new Date().toLocaleString()} - New Request Received | URL: ${req.url}\n`;

    fs.appendFile("log.txt", log, (err) => {
        if (err) console.log(err);
    });

    switch (req.url) {
        case '/home':
            fs.readFile("home.txt", "utf-8", (err, data) => {
                if (err) {
                    res.end("Error reading home.txt");
                } else {
                    res.end(data);
                }
            });
            break;
        case '/about':
            fs.readFile("about.txt", "utf-8", (err, data) => {
                if (err) {
                    res.end("Error reading about.txt");
                } else {
                    res.end(data);
                }
            })
            break;
        case '/skills':
            fs.readFile("skills.txt", "utf-8", (err, data) => {
                if (err) {
                    res.end("Error reading contact.txt");
                } else {
                    res.end(data);
                }
            });
            break;
        default:
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("<h1>404 Page Not Found</h1>");
            break;
    }

    // if (req.url === "/") {
    //     fs.readFile("home.txt", "utf-8", (err, data) => {
    //         if (err) {
    //             res.end("Error reading home.txt");
    //         } else {
    //             res.end(data);
    //         }
    //     });
    // }

    // else if (req.url === "/about") {
    //     fs.readFile("about.txt", "utf-8", (err, data) => {
    //         if (err) {
    //             res.end("Error reading about.txt");
    //         } else {
    //             res.end(data);
    //         }
    //     });
    // }

    // else if (req.url === "/skills") {
    //     fs.readFile("skills.txt", "utf-8", (err, data) => {
    //         if (err) {
    //             res.end("Error reading contact.txt");
    //         } else {
    //             res.end(data);
    //         }
    //     });
    // }

    // else {
    //     res.writeHead(404, { "Content-Type": "text/html" });
    //     res.end("<h1>404 Page Not Found</h1>");
    // }
});

server.listen(PORT, () => {
    console.log("Server started on port 5500");
    console.log(`Click Here: http://localhost:${PORT}`);
});
