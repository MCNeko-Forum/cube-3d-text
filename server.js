import express from "express";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const HTTPS_PORT = 9668;
const HTTP_PORT = 9667;
const KEY_PATH = "D:/mkcert/localhost-key.pem";
const CERT_PATH = "D:/mkcert/localhost.pem";

export const app = express();
app.enable("strict routing");
app.use(express.json());

app.use("/assets", express.static(path.join(root, "static", "assets")));
app.use("/static", express.static(path.join(root, "static")));
app.use("/md", express.static(path.join(root, "static", "md")));

for (const directory of ["materials", "overlay-preview", "icon", "font"]) {
  app.use(`/${directory}`, express.static(path.join(root, "public", directory)));
}

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const requestPath = req.path;
  if (requestPath === "/" || requestPath === "/index.html") {
    return res.sendFile(path.join(root, "index.html"));
  }
  return next();
});

app.use("/", express.static(path.join(root, "public")));
// 复现线上把项目根目录整体上传到 /tools/3dtext/ 的部署结构。
app.use("/tools/3dtext", express.static(root));
app.use(express.static(root));
app.use((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.status(404).type("text/plain").send("Not found");
    return;
  }
  res.sendFile(path.join(root, "index.html"));
});

// HTTP 入口：按请求主机名跳 HTTPS；HTTPS 不可用时保留在 HTTP（不跳转）
function createHttpEntry(httpsPort, serve) {
  const probeCache = new Map();
  const probeHttps = (host) => new Promise((resolve) => {
    const req = https.request({ host, port: httpsPort, path: "/", method: "HEAD", rejectUnauthorized: false, timeout: 1500 }, (res) => {
      res.resume();
      resolve(true);
    });
    req.on("error", () => resolve(false));
    req.on("timeout", () => { req.destroy(); resolve(false); });
    req.end();
  });
  const isHttpsAvailable = (host) => {
    const cached = probeCache.get(host);
    if (cached && Date.now() - cached.at < 2000) return cached.promise;
    const promise = probeHttps(host);
    probeCache.set(host, { at: Date.now(), promise });
    return promise;
  };
  return (req, res) => {
    const host = (req.headers.host || "localhost").replace(/:\d+$/, "");
    void isHttpsAvailable(host).then((available) => {
      if (!available) return serve(req, res);
      res.writeHead(302, { Location: `https://${host}:${httpsPort}${req.url || "/"}` });
      res.end();
    });
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (fs.existsSync(KEY_PATH) && fs.existsSync(CERT_PATH)) {
    https
      .createServer(
        {
          key: fs.readFileSync(KEY_PATH),
          cert: fs.readFileSync(CERT_PATH),
        },
        app,
      )
      .listen(HTTPS_PORT, () => {
        console.log(`HTTPS: https://localhost:${HTTPS_PORT}`);
      });
  } else {
    console.warn(`证书不存在（${KEY_PATH} / ${CERT_PATH}），仅启用 HTTP: http://localhost:${HTTP_PORT}`);
  }

  const httpEntry = createHttpEntry(HTTPS_PORT, app);
  http
    .createServer((req, res) => {
      if (req.url === "/__playwright_ready") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("ok");
        return;
      }
      httpEntry(req, res);
    })
    .listen(HTTP_PORT, () => {
      console.log(`HTTP: http://localhost:${HTTP_PORT}（按主机名跳 HTTPS，HTTPS 不可用时保留 HTTP）`);
    });
}
