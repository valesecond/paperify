import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const FRONT_PORT = process.env.FRONT_PORT || 3001;
const BACKEND_URL = process.env.BACKEND_URL;

app.use((req, res, next) => {
  const connectTarget = BACKEND_URL ? BACKEND_URL : "http://localhost:3000";
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self' data:",
      `connect-src 'self' ${connectTarget}`,
      "frame-ancestors 'none'",
    ].join("; ")
  );

  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader(
    "Permissions-Policy",
    "geolocation=(), camera=(), microphone=()"
  );

  next();
});

app.use("/paperify", async (req, res) => {
  if (!BACKEND_URL) {
    return res.status(500).json({ error: "BACKEND_URL não configurado" });
  }

  const targetPath = req.originalUrl.replace("/paperify", "") || "/";
  const url = BACKEND_URL.replace(/\/$/, "") + targetPath;

  try {
    const forwardHeaders = { ...req.headers };
    delete forwardHeaders.host;

    const fetchOpts = {
      method: req.method,
      headers: forwardHeaders,
    };

    if (!["GET", "HEAD"].includes(req.method)) {
      const contentType = (req.headers["content-type"] || "").toLowerCase();
      if (contentType.includes("application/json")) {
        fetchOpts.body = JSON.stringify(req.body ?? {});
      } else {
        fetchOpts.body = req;
      }
    }

    const backendRes = await fetch(url, fetchOpts);

    res.status(backendRes.status);
    backendRes.headers.forEach((value, name) => {
      if (name.toLowerCase() === "transfer-encoding") return;
      res.setHeader(name, value);
    });

    if (backendRes.status === 204) {
      return res.end();
    }

    const contentType = (
      backendRes.headers.get("content-type") || ""
    ).toLowerCase();

    if (contentType.includes("application/json")) {
      const data = await backendRes.json();
      return res.json(data);
    }

    if (contentType.startsWith("text/") || contentType.includes("html")) {
      const text = await backendRes.text();
      return res.send(text);
    }

    const buffer = Buffer.from(await backendRes.arrayBuffer());
    return res.send(buffer);
  } catch (err) {
    console.error("Proxy error:", err);
    return res.status(502).json({ error: "Backend indisponível" });
  }
});

app.use(express.static(path.join(__dirname, "static")));

app.use((req, res, next) => {
  if (req.method !== "GET") return next();

  const accept = req.headers.accept || "";
  if (accept.includes("text/html") || accept === "*/*") {
    res.sendFile(path.join(__dirname, "static", "index.html"), (err) => {
      if (err) next(err);
    });
  } else {
    next();
  }
});

app.listen(FRONT_PORT, () => {
  console.log(`🚀 Paperify Frontend rodando na porta ${FRONT_PORT}`);
});
