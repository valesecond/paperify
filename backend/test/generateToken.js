import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const payloadUser = {
  id: "123",
  name: "Segundo",
  role: "user",
};

const payloadApi = {
  key: "MINHA_API_KEY_ABC",
  type: "api",
};

const tokenUser = jwt.sign(payloadUser, process.env.JWT_SECRET); // sem expiresIn
const tokenApi = jwt.sign(payloadApi, process.env.API_KEY);

console.log("Token User (não expira):", tokenUser);
console.log("Token API (não expira):", tokenApi);
