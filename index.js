const http = require("http");
const fs = require('fs');

const server = http.createServer((req, res) => {

    let log = `${new Date().toLocaleString()} New Request Received......URL : ${req.url}\n`;


    if (req.url === "/") {
        fs.appendFile("./req.txt", log, (err) => {
            if(err){
                console.log(err);
            }
        })

        res.write("<h1>Welcome to Home Page....</h1>");
        res.end();
    }

    else if (req.url === "/about") {
        fs.appendFile("./req.txt", log, (err) => {
            if(err){
                console.log(err);
            }
        })

        res.write("<h1>Welcome to about Page....</h1>");
        res.end();
    }

    else if (req.url === "/contact") {
        fs.appendFile("./req.txt", log, (err) => {
            if(err){
                console.log(err);
            }
        })

        res.write("<h1>Welcome to contact Page....</h1>");
        res.end();
    }

    else {
        res.write("<h1>404 not found </h1>");
        res.end("404 Page Not Found");
    }
});

server.listen(5000, () => {
    console.log("Server started on port 8000");
});
