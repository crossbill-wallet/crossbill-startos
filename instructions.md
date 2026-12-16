# Crossbill

## Documentation

- [Crossbill on StartOS](https://github.com/crossbill-wallet/crossbill/blob/main/docs/server.md) - how the browser version differs from the iPhone app
- [Running your own bridge](https://github.com/crossbill-wallet/crossbill/blob/main/docs/own-bridge.md) - letting your Lightning Fork node pay invoices on the SHA256 chain itself

## What you get on StartOS

- **Web UI:** Crossbill in your browser, on a computer or a phone, on your network or wherever else you've made this interface reachable. One password signs you in.
- **Your Bitcoin node does the work.** Crossbill reads the chain and keeps its watch-only wallets in the node's `cormorant` wallet, the same one the Crossbill iPhone app and desktop Shrike use, so a wallet you already have there opens with no rescan.
- **No seed words, ever.** You add a wallet from the key your Krux shows, and every send is signed on the Krux.
- **Lightning,** when you pair Crossbill with Lightning Fork. If Lightning Fork runs on this server, Crossbill reaches it here directly.
- **Swap on DEX,** when you pair Crossbill with BasicSwap: buy XBT from other people, post offers of your own, follow your swaps, and move coins in and out of BasicSwap's wallets, from the Market tab. Crossbill reaches BasicSwap through Tor, so it needs Tor installed on this server.
- **Mining,** when you pair Crossbill with the KD Box Dashboard, for Goldshell KD Box miners converted to BLAKE2b. If the dashboard runs on this server, Crossbill reaches it here directly.

## Getting set up

1. **Install Bitcoin first,** following the BLAKE2b chain: Bitcoin Knots 29.4.1 or later, not the pre-RDTS Knots flavor or Bitcoin Core. If Bitcoin asks to turn its wallet on for Crossbill, run that.
2. **Run Set Password** on Crossbill. Copy the password it shows into your password manager: it is shown only once.
3. **Start Crossbill,** then open the **Web UI** interface at its `https://` address and sign in. The camera works only on a secure address: that one, or an onion address in Tor Browser.
4. **Add your Krux wallet.** On the Krux, show its key's QR code, then in Crossbill choose **Scan the Krux's key** and hold the code up to the camera. Or save the key to microSD and choose **Open the key file from microSD**. Check the balance and the first receive address match what you expect.
5. **Try a small send.** Build it and follow the steps on the **Sign on your Krux** screen: the Krux reads Crossbill's codes with **Load from camera**, signs with **Sign to QR code**, and you choose **Scan the Krux's signed codes**. With a microSD card instead, choose **Save for microSD instead**, then **Open the signed file**.

## Using Crossbill

### Scanning QR codes

Wherever Crossbill asks you to scan, it opens the camera of the device you're using: your phone's when you have Crossbill open on your phone, your computer's when it's open there. Under the camera there are two more ways in:

- **Open a picture of the code:** for a code on the same screen as Crossbill, take a screenshot of it and open the screenshot. A photo of a code works too.
- **Paste the code's text:** if you have the code as text.

If the browser blocks the camera, allow it in the browser's settings for this site.

### Lightning

1. In Lightning Fork's dashboard, open **Mobile app**, then **Pair a phone**.
2. In Crossbill, open **Settings**, **Node and Lightning**, then **Lightning**, and choose **Scan**. With the dashboard on the same computer, use **Open a picture of the code** with a screenshot of it, or open Crossbill on your phone and scan the code there. The code works once, for five minutes.

The dashboard lists the pairing as **Crossbill on StartOS**; remove it there to cut Crossbill off. Until you turn payments on, Crossbill shows balances and activity and makes invoices, but refuses every payment.

### Mining

1. Install **KD Box Dashboard** (0.2.0 or later) from the Crossbill registry and add your miners in it.
2. In its Web UI, choose **Pair Crossbill** at the top.
3. In Crossbill, open the **Mining** tab, choose **Pair with your dashboard**, then **Scan**. With the dashboard on the same computer, use **Open a picture of the code** with a screenshot of it, or **Paste** after the dashboard's **Copy**. The code works once, for ten minutes.

The dashboard lists the pairing as **Crossbill on StartOS**; remove it there to cut Crossbill off. Contacts, which used to have the Mining tab's place, are in **Settings**.

### Swap on DEX

1. Install **Tor** on this server if it isn't installed: Crossbill reaches BasicSwap at its Tor address, including a BasicSwap on this same server.
2. In StartOS, open **BasicSwap**, then **Interfaces**, and copy the **Tor** address, the one ending in `.onion`. If there isn't one, add a Tor address to the interface first.
3. Open BasicSwap's **Actions** and run **Show website password**.
4. In Crossbill, open the **Market** tab and choose **Swap on DEX**, then **Pair BasicSwap**. Paste the address, type the password and choose **Connect**. The first time can take a minute.

Until you run **Turn On Swap Spending**, Swap on DEX shows the order book, your swaps, your own offers and BasicSwap's wallets with their deposit addresses, plans a buy and takes an offer off the order book, but refuses every bid, new offer, accepted bid and withdrawal. That password can do everything on your BasicSwap, so with spending on, anyone who can sign in to Crossbill can withdraw from its wallets.

BasicSwap keeps no list of paired apps. To cut Crossbill off, run **Rotate website password** on BasicSwap, or choose **Unpair from this BasicSwap** in Crossbill's Settings, Swap on DEX.

### Actions

- **Set Password:** makes a new random password and signs out every open session. Run it if you lose the password, or want to sign everyone out.
- **Turn On Lightning Payments / Turn Off Lightning Payments:** lets the Crossbill page pay from Lightning Fork, or stops it. Takes effect straight away. Once it's on, anyone who can sign in to Crossbill can pay, so keep the password to yourself.
- **Turn On Swap Spending / Turn Off Swap Spending:** lets Swap on DEX bid, buy, post offers, accept bids on them and withdraw through your BasicSwap, or stops it. Takes effect straight away. Once it's on, anyone who can sign in to Crossbill can trade with and withdraw from every wallet in BasicSwap.

## Limitations

- **Two-factor doesn't protect the password.** You can turn two-factor on in Crossbill's Settings, and it asks for the code before sends, but here the page checks the code, and anyone signed in can read its key. Guard the password itself.
- **No notifications.** Crossbill on StartOS shows nothing while no Crossbill page is open. Notifications are part of the iPhone app.
