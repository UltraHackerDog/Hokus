# Hokus

Learn Chinese while browsing the internet.

Hokus is a Chrome extension that replaces English words on web pages with HSK Chinese vocabulary (Levels 1–6). Instead of actively studying, you just pick things up naturally while you browse.

Chrome Web Store: [https://chromewebstore.google.com/detail/hokus/mlpfkgflbfplehlahhadajmcidfclcba](https://chromewebstore.google.com/detail/hokus/mlpfkgflbfplehlahhadajmcidfclcba)

---

## What it does

- Replaces English words with Chinese, following the official HSK 1–6 curriculum
- Choose your difficulty (HSK 1 → 6) and intensity (replace 10–100% of matches)
- Hover any word for a tooltip with 汉字, pinyin, meaning, HSK level, and audio
- Click a word on the page to peek at the English (click again to switch back)
- Mark words as **known** — Hokus stops replacing them so you focus on new ones
- Optional pinyin shown above every replaced word (ruby text)
- Words are color-coded by HSK level; pick highlighted, underlined, or invisible styling
- Full searchable dictionary of all 5,000+ HSK words in the popup (English, pinyin, or 汉字 — with audio)
- Reading stats: how many words you've read in Chinese, by level
- Disable Hokus per site, or everywhere with one toggle / `Alt+Shift+H`
- Settings apply to open tabs instantly — no reload needed
- Handles dynamic pages (infinite scroll, single-page apps)

---

## Why I built this

There are already tools like this, but most of them don't follow a structured curriculum.

I wanted something that follows the official HSK levels as well as lets me focus on specific stages (e.g. only HSK 1–2)

So I built it for myself while learning Chinese.

---

## How it works

A content script scans the page's text and replaces matching English words with their Chinese equivalents, chosen from vocabulary grouped by HSK level (the word lists are checked against the official HSK 2.0 lists). Phrases win over single words ("look for" → 找, not 看+for), and code blocks, inputs, and editable areas are left alone.

Everything runs locally in the browser — no frameworks, no build step, no external requests.

---

## Privacy

- No tracking
- No data collection
- No external requests

Settings sync via your Chrome profile; known words and stats stay on your device.

---

## Run locally

1. Clone the repo
2. Open `chrome://extensions`
3. Enable Developer Mode
4. Click "Load unpacked"
5. Select the project folder

## Develop / test without loading the extension

The popup and content script fall back to `localStorage` when the Chrome
extension APIs aren't available, so you can exercise them as plain web pages:

```
node dev/server.js
# then open
http://localhost:8765/dev/test-page.html   (content script on a sample page)
http://localhost:8765/popup.html           (the popup UI)
```
