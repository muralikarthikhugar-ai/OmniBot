# 🤖 OmniBot — Offline Multimodal AI Chatbot

> A 100% offline, privacy-first multimodal AI assistant built with **Streamlit**, **Python**, and **Ollama**. Chat, write and debug code, analyze images, and summarize PDFs or code files—completely locally with zero internet required.

Created by **Murali Karthik**.

---

## ✨ Key Features

* **100% Offline & Private:** Everything runs locally on your machine—including the Streamlit UI and AI models. No API keys, no subscriptions, and no data sent to the cloud.
* **3 Specialized Local Models:** Switch models anytime directly from the **Model Selector** button right above the chat box:
  * 🧠 **`llama3.2:3b`** — General conversation, reasoning, and document analysis.
  * 💻 **`qwen2.5-coder:1.5b`** — Programming, debugging, and code generation.
  * 👁️ **`moondream`** — Lightweight computer vision for image analysis.
* **Multimodal File Support:** Attach images (`.png`, `.jpg`, `.jpeg`), PDFs (`.pdf`), and code/text files (`.txt`, `.py`, `.c`, `.java`, `.html`, `.css`, `.js`) directly inside the chat bar.
* **Persistent Chat History (`chats.json`):** Conversations are automatically saved locally, auto-titled, and listed in the sidebar with one-click loading and **🗑️ Delete** buttons.
* **Dedicated Prompt Settings:** Customize OmniBot's behavior with quick presets (*General Assistant*, *Coding Expert*, *Concise Tutor*) or write your own system prompt, saved persistently in `settings.json`.
* **Live Token Streaming:** Responses stream word-by-word with built-in Markdown rendering and code syntax highlighting.

---

## 🛠️ Tech Stack

* **Frontend & App Framework:** Streamlit
* **Backend & Logic:** Python 3.10+
* **Package Manager:** `uv` (or standard `pip`)
* **Local AI Engine:** Ollama
* **Document Parsing:** `pypdf`
* **Storage:** Local JSON (`chats.json`, `settings.json`)

---

## 📂 Project Structure

```text
OmniBot/
├── app.py              # Complete Streamlit app (Chat + Settings + JSON storage)
├── requirements.txt    # Python dependencies (streamlit, ollama, pypdf)
├── pyproject.toml      # Project configuration (managed by uv)
├── .gitignore          # Files ignored by Git
├── README.md           # Project documentation
├── chats.json          # Auto-created locally to store saved chat histories
└── settings.json       # Auto-created locally to store model & prompt preferences
```

---

## 🚀 Installation & Setup Guide

### 1. Prerequisites
Install **Git**, **Ollama**, and **uv** (or Python 3.10+) for your operating system:

#### 🪟 Windows
1. **Git:** Download from [git-scm.com](https://git-scm.com/downloads).
2. **Ollama:** Download the Windows installer from [ollama.com/download](https://ollama.com/download) (or run `irm https://ollama.com/install.ps1 | iex` in PowerShell). Make sure Ollama is running in your system tray.
3. **uv:** Open PowerShell and run:
   ```powershell
   powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
   ```
   *(Restart your terminal after installing.)*

#### 🍎 macOS
1. **Git:** Run `xcode-select --install` in Terminal (or install via Homebrew).
2. **Ollama:** Download from [ollama.com/download](https://ollama.com/download) and open the app so it runs in the menu bar.
3. **uv:** Open Terminal and run:
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

#### 🐧 Linux
1. **Git:**
   ```bash
   sudo apt update && sudo apt install git -y
   ```
2. **Ollama:**
   ```bash
   curl -fsSL https://ollama.com/install.sh | sh
   ```
   Start the Ollama service if it isn't running automatically:
   ```bash
   ollama serve
   ```
3. **uv:**
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

---

### 2. Clone the Repository
Open your terminal and clone the project:

```bash
git clone https://github.com/muralikarthikhugar-ai/OmniBot.git
cd OmniBot
```

---

### 3. Install Dependencies
Using **`uv`** (recommended):
```bash
uv sync
```
*(Or if you prefer standard `pip`:)*
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

---

### 4. Download the Local AI Models
Pull the 3 required models into Ollama (one-time download of ~4 GB total):

```bash
ollama pull llama3.2:3b
ollama pull qwen2.5-coder:1.5b
ollama pull moondream
```

Verify all 3 models are installed:
```bash
ollama list
```

---

### 5. Run OmniBot
Start the Streamlit server:

```bash
uv run streamlit run app.py
```
*(Or if using `pip`: `streamlit run app.py`)*

Your browser will automatically open at **`http://localhost:8501`**.

---

## 💡 Usage Guide

1. **Switch Models:** Click the **🧠 Model** button directly above the chat input box to switch between Llama 3.2, Qwen 2.5 Coder, and Moondream.
2. **Attach Files & Images:** Click the paperclip icon inside the chat box to upload a `.png`/`.jpg` (automatically routed to `moondream`) or a `.pdf`/code file for analysis.
3. **Manage Chats:** Use **➕ New Chat** in the sidebar to start fresh, click any saved chat to resume it, or click **🗑️** to permanently delete it from `chats.json`.
4. **Customize Prompts:** Open **⚙️ Settings** in the sidebar to pick a prompt preset or write your own system instructions.

---

## 🔧 Troubleshooting

* **`Could not connect to Ollama`:** Make sure the Ollama app is running in the background (check your system tray on Windows, menu bar on macOS, or run `ollama serve` on Linux).
* **`uv trampoline failed to canonicalize script path` (Windows):** This happens if you rename or move the project folder. Fix it by deleting `.venv` and running `uv sync` again:
  ```powershell
  Remove-Item -Recurse -Force .venv
  uv sync
  ```
* **Slow First Response:** The first reply after starting Ollama takes a few seconds while the model loads into RAM. Subsequent replies will be much faster. (8 GB+ RAM recommended.)