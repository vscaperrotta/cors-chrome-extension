<h3 align='center'>Accesso - アクセッソ</h3>
<br />
<div align='center'>
   <img src='./public/icons/icon128.png' width='48' />
</div>
<br />

**Accesso** is a Google Chrome extension designed to help developers test cross-origin requests by bypassing the browser’s CORS policy.

![Accesso in the browser](assets/01-popup.png)

[Chrome Web Store images](assets/)

---

## Key Features

- **CORS testing**: Enable or disable response header changes from the toolbar popup and configure the allowed HTTP methods.
- **Appearance**: The popup follows the system light or dark theme.

---

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/vscaperrotta/cors-chrome-extension
   ```
2. Install dependencies with npm:
   ```bash
   npm install
   ```
3. Start the development environment:
   ```bash
   npm run dev
   ```
4. Create a production build:
   ```bash
   npm run build
   ```
5. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the generated `dist` folder.

---

## Available Scripts

Scripts can be run using npm:

- **Development**:
  ```bash
  npm run dev
  ```
  Starts the development environment with Vite.

- **Build**:
  ```bash
  npm run build
  ```
  Generates the production build, manifest, and ZIP archive.

- **Periodic build**: `npm run build:watch` runs a full build immediately and every minute. Stop it with `Ctrl+C` and reload the extension in Chrome after each build.
- **ZIP**: `npm run zip` runs the full build and creates the ZIP archive.
- **Lint**: `npm run lint` runs ESLint.
- **Preview**: `npm run preview` serves the production build locally.

---

## Project Structure

- **`assets/`**: Static resources such as images and icons.
- **`config/`**: Additional configuration files.
- **`public/`**: Static files not processed by the bundler.
- **`scripts/`**: Utility scripts for automation.
- **`src/`**: Source code for the extension.

---

## Main Dependencies

- **React** and **React DOM** for the interface.
- **Vite** for development and production builds.
- **Sass** for styling.
- **webextension-polyfill** for browser extension APIs.

Dependency versions are listed in `package.json` and the lockfile.

---

## Requirements

- **Node.js**: >= 24.24.0 (the version in `.nvmrc`)
- **Package Manager**: npm (11.21.3)

---

## License

This project is released under the [MIT](LICENSE.md) license. You are free to use, modify, and redistribute it under the terms of the license.

---

## Authors

Created by Vittorio Scaperrotta.

---

## Contributions

Contributions, bug reports, and suggestions are welcome! Open an issue or submit a pull request in the repository.

---

## Privacy

Refer to the [PRIVACY.md](PRIVACY.md) file for details on the privacy policy.

---

## Roadmap

Check the [TODO.md](TODO.md) file for a list of planned features and tasks.

