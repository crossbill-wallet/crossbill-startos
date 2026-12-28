import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.1:0',
  releaseNotes: {
    en_US:
      'Crossbill 0.8.1: every coin in Swap on DEX has its picture. BasicSwap now offers PIVX, Dash, Firo, Bitcoin Cash and Dogecoin, and Crossbill showed those as letters in a plain circle. Their pictures are included now, with Particl, Decred, Namecoin, Wownero and USDT0 for a BasicSwap that has those wallets.',
    es_ES:
      'Crossbill 0.8.1: cada moneda de Swap on DEX tiene su imagen. BasicSwap ofrece ahora PIVX, Dash, Firo, Bitcoin Cash y Dogecoin, y Crossbill las mostraba con letras en un círculo liso. Ahora se incluyen sus imágenes, junto con las de Particl, Decred, Namecoin, Wownero y USDT0 para un BasicSwap que tenga esos monederos.',
    de_DE:
      'Crossbill 0.8.1: Jede Münze in Swap on DEX hat ihr Bild. BasicSwap bietet jetzt PIVX, Dash, Firo, Bitcoin Cash und Dogecoin an, und Crossbill zeigte diese als Buchstaben in einem einfachen Kreis. Ihre Bilder sind jetzt enthalten, dazu die von Particl, Decred, Namecoin, Wownero und USDT0 für ein BasicSwap, das diese Wallets hat.',
    pl_PL:
      'Crossbill 0.8.1: każda moneta w Swap on DEX ma swój obrazek. BasicSwap oferuje teraz PIVX, Dash, Firo, Bitcoin Cash i Dogecoin, a Crossbill pokazywał je jako litery w zwykłym kółku. Ich obrazki są teraz dołączone, razem z obrazkami Particl, Decred, Namecoin, Wownero i USDT0 dla BasicSwap, który ma te portfele.',
    fr_FR:
      'Crossbill 0.8.1 : chaque monnaie de Swap on DEX a son image. BasicSwap propose désormais PIVX, Dash, Firo, Bitcoin Cash et Dogecoin, et Crossbill les affichait sous forme de lettres dans un simple cercle. Leurs images sont maintenant incluses, avec celles de Particl, Decred, Namecoin, Wownero et USDT0 pour un BasicSwap qui possède ces portefeuilles.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
