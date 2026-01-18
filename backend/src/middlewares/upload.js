import multer from "multer";
import path from "path";

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === ".html") {
      cb(null, true);
    } else {
      cb(new Error("Apenas arquivos .html são permitidos"));
    }
  },
});
