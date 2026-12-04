# ChessMaster

ChessMaster — o‘zbek tilida ishlaydigan zamonaviy shaxmat o‘rganish va o‘ynash platformasi. Loyiha Next.js, TypeScript, Tailwind CSS, chess.js va Stockfish 19 (WebAssembly) texnologiyalariga asoslangan. Barcha o‘yin jarayonlari brauzerda bajariladi; backend, akkaunt yoki pullik API talab qilinmaydi.

## Asosiy imkoniyatlar

- Bot bilan o‘yin: Easy, Medium, Hard darajalari.
- Stockfish 19 Web Worker orqali ishlaydi, interfeys qotib qolmaydi.
- Ikki kishilik mahalliy o‘yin: bitta doskada ikki o‘yinchi.
- 1, 3, 5 va 10 daqiqalik timestamp asosidagi soatlar.
- To‘liq shaxmat qoidalari: rokirovka, en passant, piyodani aylantirish, shax, mat, pat, takroriy pozitsiya, 50 yurish qoidasi, yetarli material yo‘qligi.
- O‘zbekcha username tizimi: 3–20 belgi, localStorage’da saqlanadi.
- O‘yin statistikasi: jami o‘yinlar, g‘alaba, mag‘lubiyat, durang, bot darajalari va lokal o‘yinlar.
- Har bir figura uchun interaktiv doska, yurish animatsiyasi va amaliy mashq.
- Mobil, planshet va desktop uchun responsive dizayn.
- SEO metadata, favicon va Open Graph.

## Texnologiyalar

| Texnologiya | Vazifasi |
| --- | --- |
| Next.js 16 | App Router va sahifalar |
| TypeScript | Type-safe kod |
| Tailwind CSS 4 | Dizayn va responsive interfeys |
| chess.js | Shaxmat qoidalari va o‘yin holati |
| Stockfish.js 19 | Bot dvigateli |
| Web Workers | Stockfish’ni asosiy threaddan alohida ishlatish |
| WebAssembly | Stockfish’ni brauzerda ishlatish |
| localStorage | Username va statistika |
| Vitest | Unit testlar |
| Playwright | E2E testlar |
| Vercel | Hosting va deployment |

## Loyiha tuzilmasi

```text
src/
  app/
    page.tsx
    play/page.tsx
    local-game/page.tsx
    learn/page.tsx
    statistics/page.tsx
    layout.tsx
    globals.css

  components/
    chess/
      ChessBoard.tsx
      ChessPiece.tsx
      ChessClock.tsx
      MoveHistory.tsx
      GameControls.tsx
      GameResultDialog.tsx
      GameScreen.tsx
      GameSetup.tsx
      PromotionDialog.tsx
    layout/
      Header.tsx
      Footer.tsx
      UsernameDialog.tsx
    learn/
      PieceLearning.tsx
    providers/
      UserProvider.tsx
    statistics/
      StatisticsView.tsx
    ui/
      Badge.tsx
      Button.tsx
      Card.tsx
      Input.tsx
      Modal.tsx

  hooks/
    useChessGame.ts
    useChessClock.ts
    useStockfish.ts

  lib/
    chess/
      bot-engine.ts
      chess-clock.ts
      chess-rules.ts
      stockfish-client.ts
    storage/
      local-storage.ts
      statistics.ts
      username.ts
    sound.ts
    utils.ts

  data/
    pieces.ts

  types/
    chess.ts

public/
  engine/
    stockfish-19-lite-single.js
    stockfish-19-lite-single.wasm
  pieces/
    wK.svg ... bP.svg
  sounds/
    move.wav
    capture.wav
    check.wav
    end.wav

tests/
  unit/
  e2e/
```

## Lokal ishga tushirish

Talab: Node.js 20+ va npm.

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:3000` manzilini oching.

Production build:

```bash
npm run build
npm start
```

## Testlar

Unit testlar:

```bash
npm test
```

E2E testlar:

```bash
npm run e2e
```

E2E testlar Playwright orqali ishlaydi va tizimda o‘rnatilgan Google Chrome’dan foydalanadi. Chrome mavjud bo‘lmasa, uni o‘rnatish yoki `playwright.config.ts` ichidagi `channel: "chrome"` sozlamasini olib tashlab, `npx playwright install chromium` bajarish mumkin.

Barcha tekshiruvlar:

```bash
npx tsc --noEmit
npm run lint
npm test
npm run e2e
npm run build
```

## Vercel’ga joylashtirish

1. Loyihani GitHub repozitoriyasiga yuklang.
2. [vercel.com](https://vercel.com) da yangi loyiha yarating va GitHub repozitoriyasini ulang.
3. Framework: **Next.js**. Build command: `npm run build`. Output directory: `.next`.
4. Environment variables qo‘shish shart emas.
5. Deploy qiling.

Stockfish fayllari `public/engine/` ichida joylashgan. Vercel ularni statik asset sifatida yetkazadi. Web Worker `"/engine/stockfish-19-lite-single.js"` manzilidan yuklanadi va mos `.wasm` faylni yonidan topadi.

## Ma’lumotlar saqlanishi

localStorage kalitlari:

- `chessmaster.username`
- `chessmaster.stats.v1`
- `chessmaster.sound`

Brauzer ma’lumotlarini o‘chirish username va statistikani yo‘qotadi. Statistika faqat o‘yin yakunlanganda yangilanadi va bir o‘yin uchun bir marta yoziladi.

## Stockfish haqida

Stockfish.js 19 paketi GPL-3.0 litsenziyasi ostida tarqaladi. Ushbu loyihada dvigatelning standart `lite-single` WASM versiyasi ishlatiladi. Dvigatel kodi o‘zgarishsiz qoldirilgan.

## QA ro‘yxati

- [x] Bot uch darajada qonuniy yurish qiladi.
- [x] Bot ikkala rangda o‘ynaydi.
- [x] O‘yin tugagach bot yurmaydi.
- [x] Rokirovka, en passant va promotion ishlaydi.
- [x] Shax, mat, pat va durang qoidalari ishlaydi.
- [x] Timer timestamp asosida ishlaydi va manfiy qiymatga tushmaydi.
- [x] Statistika ikki marta yozilmaydi.
- [x] Mobil va desktop ko‘rinishlari mavjud.
- [x] Production build muvaffaqiyatli o‘tadi.
- [x] Vercel uchun statik Next.js arxitekturasi tayyor.