import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import xss from "xss";
import mongoSanitize from "express-mongo-sanitize";

import rateLimiter from "./middlewares/rateLimiter.js";
import timestamp from "./middlewares/timestamp.js";
import pdf from "./routes/mista/pdf.routes.js";

dotenv.config();

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: [
          "'self'",
          ...(process.env.CSP_CONNECT_SRC?.split(",") || []),
        ],
        frameAncestors: ["'none'"],
      },
    },
  })
);
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "*",
    methods: ["GET", "POST", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization", "X-API-Key"],
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  if (req.body) mongoSanitize.sanitize(req.body);
  next();
});
const SKIP_SANITIZE_KEYS = ["html", "css", "template", "markup"];

function sanitize(obj) {
  if (!obj || typeof obj !== "object" || Buffer.isBuffer(obj)) return;

  for (const key in obj) {
    if (SKIP_SANITIZE_KEYS.includes(key)) continue;

    const value = obj[key];

    if (typeof value === "string") {
      obj[key] = xss(value);
    } else if (typeof value === "object") {
      sanitize(value);
    }
  }
}

app.use((req, res, next) => {
  sanitize(req.body);
  sanitize(req.query);
  sanitize(req.params);
  next();
});

app.use(rateLimiter);

app.use(timestamp);

app.use("/pdf", pdf);

export default app;
