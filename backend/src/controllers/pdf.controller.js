import { buildHtml } from "../services/template.service.js";
import { generatePdf } from "../services/pdf.service.js";

export async function renderPdf(req, res, next) {
  try {
    let htmlContent;

    // 1️⃣ Se veio arquivo HTML
    if (req.file) {
      htmlContent = req.file.buffer.toString("utf-8");
    }
    // 2️⃣ Se veio JSON com template.html
    else if (req.body?.template?.html) {
      htmlContent = req.body.template.html;
    } else {
      return res.status(400).json({ error: "Template HTML obrigatório" });
    }

    const { data = {}, pdf = {} } = req.body;

    // Gera o HTML final com handlebars
    const html = await buildHtml({ html: htmlContent }, data);

    // Gera o PDF
    const buffer = await generatePdf(html, pdf);

    res.setHeader("Content-Type", "application/pdf");
    res.send(buffer);
  } catch (err) {
    next(err);
  }
}
