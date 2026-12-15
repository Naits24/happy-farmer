# Happy Farmer V5 — Telegram Mini App project

## Project layout

- `index.html` — game page and file references
- `css/style.css` — original V5 styling
- `js/game.js` — original V5 game logic, kept as a classic script for its inline game buttons
- `js/telegram.js` — Telegram Mini App startup bridge and per-Telegram-user local save namespace
- `assets/` — reserved for optional images and icons

## Open locally in Acode

1. Extract this ZIP into a folder on your Android phone.
2. Open the `FarmV5Telegram` folder in Acode.
3. Preview `index.html` in a browser or Acode preview.
4. The Telegram bridge safely falls back to normal browser mode outside Telegram.

## Publish as a Telegram Mini App

1. Upload the complete folder contents to a static HTTPS host (for example, GitHub Pages).
2. In Telegram, create a bot with `@BotFather` using `/newbot`.
3. Configure the bot's Mini App/menu button with the published HTTPS URL (BotFather `/setmenubutton`).
4. Open the bot and launch the Mini App.

No bot token is needed in this front-end project. Never put a bot token in HTML or JavaScript.

## Local save behavior and limitations

- Saves remain in the browser's `localStorage` on that device/browser installation.
- When opened inside Telegram, the save key is namespaced by Telegram user ID so multiple Telegram accounts on the same device do not intentionally share the same farm save.
- This is not cloud backup. Clearing browser data, changing device, or using a different browser/WebView storage context can lose access to the save. Use the in-game Backup/Restore controls to export/import a JSON backup where available.
- Telegram user information read in the browser is only used here to separate local save keys. It is not server-verified authentication and must not be trusted for payments, admin permissions, or shared multiplayer features.
- The current NPC community and trading are local simulations. They do not become real cross-player multiplayer merely by launching inside Telegram.

## Important admin note

The existing World Admin panel is preserved as part of the local game. Since this build has no trusted backend, it is not secure global administration. Do not use it to control shared player accounts or real purchases.

## Compatibility note

The original V5 game code is retained, with its CSS and JavaScript moved into separate files. This is an organization and Telegram-launch preparation pass, not a full multiplayer/cloud rewrite.
