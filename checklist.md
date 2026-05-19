# LMFill Development Checklist

## 1. Project Setup
- [x] 1.1. Create extension manifest (`manifest.json`) and boilerplate files.
  - [x] Verify (Manual): Extension loads successfully in Chrome using agent-browser.

## 2. Prompt API Validation
- [/] 2.1. Implement a polyfill using Transformers.js to simulate Chrome Prompt API.
  - [x] Verify (Code): Polyfill is implemented and bundled with background script.
  - [ ] Verify (Manual): Successfully run inference in agent-browser. (Note: Currently hitting environment resource limits/OOM during headless execution, but code is ready for local testing).

## 3. Logo Generation
- [x] 3.1. Create a nice cartoony logo for the extension (can use a simple generated shape/SVG for now).
  - [x] Verify (Manual): Logo is integrated into manifest and displays correctly.

## 4. Options Page (Personal Information & Instructions)
- [x] 4.1. Create an options UI (`options.html`, `options.js`) to save user's personal information and instructions (system prompt).
  - [x] Verify (Unit/Integration): Test saving and loading from `chrome.storage.local`.
  - [x] Verify (Manual): Use agent-browser to enter data, save, and ensure it persists.

## 5. Form Filler Core Logic
- [x] 5.1. Implement logic in a content script (`content.js`) to detect form fields on a page.
- [x] 5.2. Implement Prompt API call that takes the page context (form fields) + saved system prompt to generate field values.
- [x] 5.3. Implement logic to inject generated values into form fields.
  - [x] Verify (Unit): Test formatting of prompt given input fields.
  - [ ] Verify (Manual): Use agent-browser to navigate to a sample form and trigger the fill action successfully.

## 6. Extension Store Preparation
- [x] 6.1. Ensure all metadata is correct (manifest, icons, default locale).
- [x] 6.2. Create a `README.md` explaining the extension.
  - [x] Verify (Manual): Package extension and ensure it's ready for zip.