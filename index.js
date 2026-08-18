const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req,res) => {

    if (req.url === "/favicon.ico") return res.end();
    const log = `${Date.now()}: ${req.url} new req received \n`;
    const myUrl = url.parse(req.url);
    console.log(myUrl);
    
    fs.appendFile('log.txt', log,(err, data) => {
switch (req.url) {
    case "/":  res.end("homepage");
       
        break;
case "/about": res.end("aboutpage");
        
        break;
    default:
        res.end("404 page not found ");
       
}

     
    });

console.log(req);




});
myServer.listen(8001,() => console.log("server Started"));

