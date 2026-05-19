# LMFill Chrome Extension

LMFill is an intelligent browser extension that leverages the built-in Chrome Prompt API (Gemini Nano) to automatically fill forms on web pages based on your personal information and custom instructions.

## Features
- **Privacy First**: Uses Chrome's local on-device Prompt API. Your data never leaves your machine!
- **Smart Form Detection**: Scans visible fields on any page and determines what data to fill.
- **Customizable**: Allows you to save your personal details and custom behavioral instructions via the Options page.

## Installation for Development

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** in the top right corner.
3. Click on **Load unpacked**.
4. Select the directory containing this extension (`lmfill`).

## Usage

1. Click on the extension icon in your browser toolbar and select **Settings**.
2. Enter your personal information and any instructions (e.g., "My name is Emil...").
3. Navigate to a page with a form.
4. Click the extension icon and press **Fill Form**.
5. Watch the magic happen!

## Note on Prompt API
*Currently, the extension uses a polyfill/mock for the `window.ai` API for development purposes as the Prompt API is still rolling out. Once Chrome supports `window.ai.languageModel` broadly, the mock can simply be removed to switch back to the native implementation.*