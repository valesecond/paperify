import { launchBrowser } from "../config/puppeteer.config.js";

export async function getPage() {
  const browser = await launchBrowser();
  const page = await browser.newPage();

  await page.setJavaScriptEnabled(false);

  return { browser, page };
}
