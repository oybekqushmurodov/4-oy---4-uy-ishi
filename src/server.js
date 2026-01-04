require("dotenv").config();
const http = require("http");
const fs = require("node:fs/promises");
const path = require("node:path");
const readFile = require("../utils/readFile");
const server = http.createServer(async (req, res) => {
  let pathname = req.url.toLowerCase();
  let method = req.method.toUpperCase();

  //   IMAGE

  if (pathname === "/image" && method === "GET") {
    res.setHeader("Content-Type", "image/png");
    const image = await fs.readFile(
      path.join(
        process.cwd(),
        "public",
        "image",
        "asus-rog-8k-amoled-3840x2160-15686.png"
      )
    );
    res.end(image);
    
    // HTML
  } else if (pathname == "/html" && method == "GET") {
    res.setHeader("Content-type", "text/html");
    res.end(`
         <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Document</title>
      </head>
      <body>
          <h1>Hello world</h1>
      </body>
      </html>
        
        `);
  } else if (pathname == "/users" && method == "GET") {
      
      let users = await readFile("users.json");
      res.setHeader("Content-Type", "application/json");
 res.end(JSON.stringify(null, 4, users));  }
});
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Server is running on ${PORT}`));
