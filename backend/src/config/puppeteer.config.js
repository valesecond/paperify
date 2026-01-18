import puppeteer from "puppeteer";

const isProd = process.env.NODE_ENV === "production";

export const puppeteerConfig = {
  headless: "new",

  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--font-render-hinting=medium",
  ],

  defaultViewport: {
    width: 1240,
    height: 1754,
  },

  timeout: 30000,

  executablePath: process.env.CHROME_BIN || undefined,
};

export async function launchBrowser() {
  return puppeteer.launch(puppeteerConfig);
}
