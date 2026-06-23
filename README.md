# Blocker Remover

A Chrome extension that clears pop-ups, modals, and overlays that block the content of a web page. One click (or a keyboard shortcut) removes the blocking elements and re-enables scrolling on the page underneath.

## Features

- Removes high stacking-order overlays (cookie walls, newsletter modals, paywall-style covers, and similar blockers).
- Restores scrolling by un-hiding overflow on the page, `body`, and `html`.
- Adjustable sensitivity through a minimum z-index setting.
- Keyboard shortcut for removing blockers without opening the popup.
- Settings sync across your devices through your Google account.

## How it works

When you trigger a removal, the content script scans the page and removes elements whose computed z-index is greater than or equal to your configured threshold, while skipping common structural elements such as headers, footers, and navigation. It then sets `overflow-y: auto` on containers that were hiding overflow, so the page becomes scrollable again.

Headers, footers, and navigation elements are deliberately excluded so that removing a blocker does not strip the parts of the page you usually want to keep.

## Usage

1. Open a page that has a blocking pop-up or overlay.
2. Click the extension icon and press **Remove blockers**, or use the keyboard shortcut **Ctrl+Shift+X**.

### Settings

Open **Advanced settings** in the popup to adjust:

- **Minimum z-index**: The lowest stacking level an element must have to be treated as a blocker. Elements at or above this value are considered for removal. Lower it if a stubborn overlay is not being caught; raise it if too much is being removed. The default is `5`.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer.

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

This starts Vite and writes a development build to `dist/`. Load `dist/` as an unpacked extension (see below) and reload it from `chrome://extensions` as you make changes.

### Build

```bash
npm run build
```

This type-checks the project and writes a production build to `dist/`. The `dist/` folder is the complete, loadable extension.

### Load the extension in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode** in the top right.
3. Click **Load unpacked** and select the `dist/` folder.

## License

See [LICENSE](./LICENSE).
