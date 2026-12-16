import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_7_0_0 = VersionInfo.of({
  version: '0.7.0:0',
  releaseNotes: {
    en_US:
      'Crossbill 0.7.0: Swap on DEX. A button on the Market tab opens your own BasicSwap inside Crossbill: buy XBT with another coin, with BasicSwap’s Smart Buy planning the cheapest offers or a bid on one offer, follow each swap’s steps, and deposit to or withdraw from any of BasicSwap’s wallets. Pair it with BasicSwap’s Tor address and website password. Crossbill reaches BasicSwap through Tor, so Tor must be installed on this server. Bids and withdrawals are refused until you run the new Turn On Swap Spending action; until then Swap on DEX only shows.',
    es_ES:
      'Crossbill 0.7.0: Swap on DEX. Un botón en la pestaña Mercado abre su propio BasicSwap dentro de Crossbill: compre XBT con otra moneda, dejando que Smart Buy de BasicSwap planifique las ofertas más baratas o pujando por una sola oferta, siga los pasos de cada swap y deposite o retire en cualquiera de los monederos de BasicSwap. Vincúlelo con la dirección Tor de BasicSwap y su contraseña web. Crossbill llega a BasicSwap a través de Tor, así que Tor debe estar instalado en este servidor. Las pujas y las retiradas se rechazan hasta que ejecute la nueva acción Activar gasto en Swap; hasta entonces Swap on DEX solo muestra.',
    de_DE:
      'Crossbill 0.7.0: Swap on DEX. Eine Schaltfläche im Tab Markt öffnet Ihr eigenes BasicSwap in Crossbill: Kaufen Sie XBT mit einer anderen Münze, wobei Smart Buy von BasicSwap die günstigsten Angebote plant oder Sie auf ein einzelnes Angebot bieten, verfolgen Sie die Schritte jedes Swaps und zahlen Sie in jede Wallet von BasicSwap ein oder heben Sie daraus ab. Koppeln Sie es mit der Tor-Adresse und dem Website-Passwort von BasicSwap. Crossbill erreicht BasicSwap über Tor, daher muss Tor auf diesem Server installiert sein. Gebote und Abhebungen werden abgelehnt, bis Sie die neue Aktion Swap-Ausgaben einschalten ausführen; bis dahin zeigt Swap on DEX nur an.',
    pl_PL:
      'Crossbill 0.7.0: Swap on DEX. Przycisk na karcie Rynek otwiera Twój własny BasicSwap w Crossbill: kupuj XBT za inną monetę, pozwalając, by Smart Buy w BasicSwap zaplanował najtańsze oferty, albo składając ofertę kupna na jedną ofertę, śledź kroki każdego swapu oraz wpłacaj do dowolnego portfela BasicSwap i wypłacaj z niego. Sparuj go adresem Tor BasicSwap i jego hasłem do strony. Crossbill łączy się z BasicSwap przez Tor, więc Tor musi być zainstalowany na tym serwerze. Oferty kupna i wypłaty są odrzucane, dopóki nie uruchomisz nowej akcji Włącz wydawanie w Swap; do tego czasu Swap on DEX tylko pokazuje.',
    fr_FR:
      'Crossbill 0.7.0 : Swap on DEX. Un bouton dans l’onglet Marché ouvre votre propre BasicSwap dans Crossbill : achetez du XBT avec une autre monnaie, en laissant Smart Buy de BasicSwap planifier les offres les moins chères ou en enchérissant sur une seule offre, suivez les étapes de chaque swap, et déposez dans n’importe quel portefeuille de BasicSwap ou retirez-en. Associez-le avec l’adresse Tor de BasicSwap et son mot de passe web. Crossbill atteint BasicSwap via Tor : Tor doit donc être installé sur ce serveur. Les enchères et les retraits sont refusés tant que vous n’avez pas lancé la nouvelle action Activer les dépenses Swap ; jusque-là, Swap on DEX ne fait qu’afficher.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
