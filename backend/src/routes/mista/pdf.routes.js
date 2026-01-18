import { Router } from "express";
import auth from "../../middlewares/auth.js";
import { renderPdf } from "../../controllers/pdf.controller.js";
import { upload } from "../../middlewares/upload.js";

const router = Router();

router.use(auth(["user", "api"]));

router.post("/render", upload.single("htmlFile"), renderPdf);

export default router;
