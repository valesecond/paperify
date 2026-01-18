import puppeteer from "puppeteer";
import fs from "fs/promises";
import path from "path";
import { puppeteerConfig } from "../config/puppeteer.config.js";

export async function generatePdf(html, options = {}) {
  const browser = await puppeteer.launch(puppeteerConfig);
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: "networkidle0" });

  const buffer = await page.pdf({
    format: options.format || "A4",
    landscape: options.landscape || false,
    margin: options.margin || { top: "20px", bottom: "20px" },
    printBackground: true,
    ...options,
  });

  await browser.close();

  // Salvar na pasta test
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `test/pdf-${timestamp}.pdf`;
  const filePath = path.resolve(fileName);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, buffer);

  console.log(`PDF salvo em: ${filePath}`);

  return buffer;
}
