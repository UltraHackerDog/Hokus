# Hokus

Learn Chinese while browsing the internet.

Hokus is a Chrome extension that replaces English words on web pages with HSK Chinese vocabulary (Levels 1–6). Instead of actively studying, you just pick things up naturally while you browse.

Chrome Web Store: [https://chromewebstore.google.com/detail/hokus/mlpfkgflbfplehlahhadajmcidfclcba?authuser=2&hl=en&pli=1]

---

## What it does

- Replaces English words with Chinese (based on HSK levels)
- Lets you choose difficulty (HSK 1 → 6)
- Shows Chinese, pinyin, and meaning on hover
- Simple popup to control everything
- Easy on/off toggle

---

## Why I built this

There are already tools like this, but most of them don’t follow a structured curriculum.

I wanted something that follows the official HSK levels as well as lets me focus on specific stages (e.g. only HSK 1–2)

So I built it for myself while learning Chinese.

---

## How it works

The extension scans a page and replaces matching English words with Chinese equivalents. When you hover a word, you’ll see the translation and pinyin.

The logic runs directly in the browser using a content script :contentReference[oaicite:0]{index=0}, with vocabulary grouped by HSK level :contentReference[oaicite:1]{index=1}.

---

## Built with

Plain JavaScript, HTML, and CSS as a Chrome Extension (Manifest V3) :contentReference[oaicite:2]{index=2}.  
No frameworks, everything runs locally in the browser.

---

## Cursor AI

Built with the help of Cursor AI for faster iteration, debugging, and structuring parts of the code.

---

## Privacy

- No tracking  
- No data collection  
- No external requests  

Everything stays in your browser.

---

## Run locally

1. Clone the repo  
2. Open `chrome://extensions`  
3. Enable Developer Mode  
4. Click "Load unpacked"  
5. Select the project folder  
