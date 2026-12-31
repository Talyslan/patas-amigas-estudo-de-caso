import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const root = resolve(process.cwd(), "out");
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const isFile = (path) => existsSync(path) && statSync(path).isFile();

const resolveFile = (pathname) => {
  const decoded = decodeURIComponent(pathname);
  const direct = resolve(root, `.${decoded}`);
  if (direct.startsWith(root) && isFile(direct)) {
    return direct;
  }
  const withoutTrailing = direct.replace(/\/$/, "");
  const html = `${withoutTrailing}.html`;
  if (html.startsWith(root) && isFile(html)) {
    return html;
  }
  const index = join(direct, "index.html");
  if (index.startsWith(root) && isFile(index)) {
    return index;
  }
  return join(root, "404.html");
};

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
  const file = resolveFile(url.pathname);
  const notFound = file === join(root, "404.html") && url.pathname !== "/404.html";
  response.statusCode = notFound ? 404 : 200;
  response.setHeader("Content-Type", contentTypes[extname(file)] ?? "application/octet-stream");
  createReadStream(file)
    .on("error", () => {
      response.statusCode = 404;
      response.end("Not found");
    })
    .pipe(response);
});

server.listen(port, host);
