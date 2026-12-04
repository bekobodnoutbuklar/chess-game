import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => window.localStorage.clear());
  await page.goto("/");
});

test("home page renders navigation and hero", async ({ page }) => {
  await expect(page).toHaveTitle(/ChessMaster/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shaxmatni");
  await expect(page.getByRole("link", { name: "Bot bilan", exact: true })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "Statistika", exact: true })).toBeVisible();
});

test("username can be entered and validated", async ({ page }) => {
  await page.getByRole("button", { name: "Username" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByPlaceholder("Masalan: shaxmatchi").fill("ab");
  await dialog.getByRole("button", { name: "Saqlash" }).click();
  await expect(dialog).toContainText("kamida 3");
  await dialog.getByPlaceholder("Masalan: shaxmatchi").fill("shaxmatchi");
  await dialog.getByRole("button", { name: "Saqlash" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole("button", { name: "shaxmatchi" })).toBeVisible();
});

test("local game starts and accepts legal moves", async ({ page }) => {
  await page.goto("/local-game");
  await page.getByPlaceholder("Username kiriting").fill("Ali");
  await page.getByPlaceholder("Ikkinchi o‘yinchi").fill("Vali");
  await page.getByRole("button", { name: "O‘yinni boshlash" }).click();

  await expect(page.locator("aside").getByText("Ali", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /^e2/ }).click();
  await page.getByRole("button", { name: /^e4/ }).click();
  await expect(page.locator("text=e4").first()).toBeVisible();

  await page.getByRole("button", { name: /^e7/ }).click();
  await page.getByRole("button", { name: /^e5/ }).click();
  await expect(page.locator("text=e5").first()).toBeVisible();
});

test("piece lesson shows quiz feedback", async ({ page }) => {
  await page.goto("/learn");
  await page.getByRole("button", { name: "Ot", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Ot", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "L shaklidagi kataklar" }).click();
  await expect(page.getByText("To‘g‘ri!")).toBeVisible();
});

test("statistics page shows empty state", async ({ page }) => {
  await page.goto("/statistics");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("statistikasi");
  await expect(page.getByText("Jami o‘yinlar")).toBeVisible();
  await expect(page.getByText("Hali o‘yinlar yo‘q.")).toBeVisible();
});

test("bot game answers with a legal move", async ({ page }) => {
  await page.goto("/play");
  await page.getByPlaceholder("Username kiriting").fill("Botchi");
  await page.getByRole("button", { name: "O‘yinni boshlash" }).click();

  await page.getByRole("button", { name: /^e2/ }).click();
  await page.getByRole("button", { name: /^e4/ }).click();

  await expect(page.getByTestId("move-san")).toHaveCount(2, { timeout: 20_000 });
  await expect(page.locator("aside").getByText("Bot — O‘rtacha", { exact: true })).toBeVisible();
});

test("mobile layout supports navigation and game setup", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.addInitScript(() => window.localStorage.clear());
  await page.goto("http://127.0.0.1:3000/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shaxmatni");
  await page.getByRole("button", { name: "Menyuni ochish" }).click();
  await page.locator("header").getByRole("link", { name: "Ikki kishilik", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ikki kishilik");

  await page.getByPlaceholder("Username kiriting").fill("Mobile");
  await page.getByPlaceholder("Ikkinchi o‘yinchi").fill("Friend");
  await page.getByRole("button", { name: "O‘yinni boshlash" }).click();
  await expect(page.getByRole("button", { name: /^e2/ })).toBeVisible();
  await context.close();
});

test("stockfish web worker returns a best move", async ({ page }) => {
  await page.goto("/");
  const bestMove = await page.evaluate(
    () =>
      new Promise<string>((resolve, reject) => {
        const worker = new Worker("/engine/stockfish-19-lite-single.js");
        const timer = window.setTimeout(() => {
          worker.terminate();
          reject(new Error("Stockfish timeout"));
        }, 15000);

        worker.onmessage = (event: MessageEvent<string>) => {
          const line = String(event.data);
          if (line.startsWith("bestmove")) {
            window.clearTimeout(timer);
            worker.terminate();
            resolve(line);
          }
        };
        worker.onerror = () => {
          window.clearTimeout(timer);
          worker.terminate();
          reject(new Error("Stockfish worker error"));
        };

        worker.postMessage("uci");
        window.setTimeout(() => {
          worker.postMessage("position startpos");
          worker.postMessage("go movetime 300");
        }, 1200);
      }),
  );

  expect(bestMove).toMatch(/^bestmove [a-h][1-8][a-h][1-8][qrbn]?/);
});