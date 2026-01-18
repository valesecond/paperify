import rateLimit, { ipKeyGenerator } from "express-rate-limit";

export default rateLimit({
  windowMs: 15 * 60 * 1000,

  max: (req) => {
    if (req.auth?.type === "api") return 1000;
    if (req.auth?.type === "user") return 100;
    return 20;
  },

  keyGenerator: (req) => {
    if (req.auth?.type === "api") {
      return `api-${req.auth.key}`;
    }

    if (req.auth?.type === "user") {
      return `user-${req.auth.user.id}`;
    }

    return ipKeyGenerator(req);
  },

  standardHeaders: true,
  legacyHeaders: false,
});
