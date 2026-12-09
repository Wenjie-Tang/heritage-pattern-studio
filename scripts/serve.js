import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
const root = path.resolve(process.argv[2] || "."),
  port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=UTF-8",
  ".js": "text/javascript; charset=UTF-8",
  ".css": "text/css; charset=UTF-8",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".md": "text/plain; charset=UTF-8",
  ".png": "image/png",
};
http
  .createServer(async (req, res) => {
    try {
      let url = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      ).replace(/^\/heritage-pattern-studio(?=\/|$)/, "");
      const file = path.resolve(
        root,
        "." + (url.endsWith("/") ? url + "index.html" : url),
      );
      if (!file.startsWith(root + path.sep)) throw Error();
      const data = await readFile(file);
      res.writeHead(200, {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
      });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("404");
    }
  })
  .listen(port, "127.0.0.1", () =>
    console.log("http://127.0.0.1:" + port + "/heritage-pattern-studio/"),
  );
