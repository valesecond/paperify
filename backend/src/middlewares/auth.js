import jwt from "jsonwebtoken";

export default function auth(allowed = ["user", "api"]) {
  return (req, res, next) => {
    const apiKey = req.headers["x-api-key"];
    const authHeader = req.headers.authorization;

    if (apiKey && allowed.includes("api")) {
      if (apiKey !== process.env.API_KEY) {
        return res.status(401).json({ error: "Invalid API key" });
      }

      req.auth = {
        type: "api",
        key: apiKey,
      };

      return next();
    }

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!allowed.includes("user")) {
          return res.status(403).json({ error: "Access denied" });
        }

        req.auth = {
          type: "user",
          user: decoded,
        };

        return next();
      } catch {
        return res.status(401).json({ error: "Invalid token" });
      }
    }

    return res.status(401).json({ error: "Authentication required" });
  };
}
