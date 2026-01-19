# Simple Grammar Checker Chrome Extension

## Overview
This project is a basic Grammarly-like Chrome extension that detects grammar and spelling mistakes in text fields and suggests corrections.  
It is built using JavaScript and Chrome Extension APIs, with a combination of rule-based NLP logic and an NLP-based external API.

---

## Features
- Works on input fields and textareas across websites
- Detects grammar and spelling issues
- Custom rule-based NLP checks:
  - Sentence capitalization
  - Subject-verb agreement
  - Past tense vs present tense mismatch
- Integration with LanguageTool NLP API for advanced grammar detection
- Clean and simple popup UI

---

## Tech Stack
- JavaScript
- HTML, CSS
- Chrome Extension (Manifest v3)
- NLP (Rule-based + API-based)

---

## How It Works
1. A content script runs inside web pages and captures text from the active input or textarea.
2. When the user clicks the extension button, the popup script:
   - Applies custom rule-based NLP checks.
   - Sends the text to the LanguageTool public NLP API.
3. The detected issues and suggestions are displayed in the extension popup.

---

## API Used
- **LanguageTool Public API**
- URL: https://languagetool.org/
- No API keys or secrets are used.

---

## Installation Steps
1. Clone or download this repository.
2. Open Google Chrome and go to `chrome://extensions`.
3. Enable **Developer Mode** (top right).
4. Click **Load Unpacked**.
5. Select the project folder.
6. The extension is now ready to use.

---

## Usage
1. Click inside any text field or textarea on a webpage.
2. Type a sentence with grammar mistakes.
3. Click the extension icon and press **Check Grammar**.
4. View detected issues and suggestions in the popup.

---

## Limitations
- This is a basic grammar checker and not a full Grammarly replacement.
- Rule-based NLP checks are limited to common grammar patterns.
- API usage depends on public LanguageTool limits.

---

## Demo Video
A short demo video (2–3 minutes) showing installation and usage is included in the repository / shared along with the submission.

---

## Author
Gurjot Kaur
