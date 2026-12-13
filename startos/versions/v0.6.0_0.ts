import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_6_0_0 = VersionInfo.of({
  version: '0.6.0:0',
  releaseNotes: {
    en_US:
      'Crossbill 0.6.0: a Mining tab takes the place of Contacts, which moves to Settings. It shows your Goldshell KD Box miners through the KD Box Dashboard 0.2.0 or later, with Stop, Resume and Clear safety stop; pair it with the dashboard’s Pair Crossbill button. When the dashboard is installed on this server, Crossbill reaches it here directly. On the Wallet tab, coinbase rewards still maturing move out of Coins into a new Mined list, and the balance at the top counts them alone while it is open. The XBT price now comes from xbt.live, as Neoxa Exchange closed deposits after a breach on 29 November.',
    es_ES:
      'Crossbill 0.6.0: una pestaña Minería ocupa el lugar de Contactos, que pasa a Ajustes. Muestra sus mineros Goldshell KD Box a través de KD Box Dashboard 0.2.0 o posterior, con Detener, Reanudar y Quitar parada de seguridad; vincúlela con el botón Vincular Crossbill del panel. Cuando el panel está instalado en este servidor, Crossbill llega a él aquí directamente. En la pestaña Monedero, las recompensas de coinbase que aún maduran salen de Monedas a una nueva lista Minado, y el saldo de arriba solo las cuenta a ellas mientras está abierta. El precio de XBT ahora viene de xbt.live, ya que Neoxa Exchange cerró los depósitos tras una brecha el 29 de noviembre.',
    de_DE:
      'Crossbill 0.6.0: Ein Mining-Tab ersetzt Kontakte, die in die Einstellungen wandern. Er zeigt Ihre Goldshell-KD-Box-Miner über das KD Box Dashboard 0.2.0 oder neuer, mit Anhalten, Fortsetzen und Sicherheitsabschaltung aufheben; koppeln Sie ihn über die Schaltfläche Crossbill koppeln im Dashboard. Ist das Dashboard auf diesem Server installiert, erreicht Crossbill es hier direkt. Im Tab Wallet wandern noch reifende Coinbase-Belohnungen aus Münzen in eine neue Liste Gemined, und das Guthaben oben zählt nur sie, solange sie offen ist. Der XBT-Preis kommt jetzt von xbt.live, da Neoxa Exchange nach einem Einbruch am 29. November die Einzahlungen geschlossen hat.',
    pl_PL:
      'Crossbill 0.6.0: karta Kopanie zastępuje Kontakty, które przenoszą się do Ustawień. Pokazuje Twoje koparki Goldshell KD Box przez KD Box Dashboard 0.2.0 lub nowszy, z przyciskami Zatrzymaj, Wznów i Usuń zatrzymanie awaryjne; sparuj ją przyciskiem Sparuj Crossbill w panelu. Gdy panel jest zainstalowany na tym serwerze, Crossbill łączy się z nim tutaj bezpośrednio. Na karcie Portfel wciąż dojrzewające nagrody coinbase przechodzą z Monet na nową listę Wykopane, a saldo u góry liczy tylko je, gdy jest otwarta. Cena XBT pochodzi teraz z xbt.live, bo Neoxa Exchange zamknęła wpłaty po włamaniu 29 listopada.',
    fr_FR:
      'Crossbill 0.6.0 : un onglet Minage remplace Contacts, qui passe dans Réglages. Il affiche vos mineurs Goldshell KD Box via KD Box Dashboard 0.2.0 ou ultérieur, avec Arrêter, Reprendre et Lever l’arrêt de sécurité ; associez-le avec le bouton Associer Crossbill du tableau de bord. Lorsque le tableau de bord est installé sur ce serveur, Crossbill l’atteint ici directement. Dans l’onglet Portefeuille, les récompenses coinbase encore en maturation quittent Pièces pour une nouvelle liste Minées, et le solde en haut ne compte qu’elles tant qu’elle est ouverte. Le prix du XBT vient désormais de xbt.live, Neoxa Exchange ayant fermé les dépôts après une intrusion le 29 novembre.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
