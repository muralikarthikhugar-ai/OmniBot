# 🤖 OmniBot: Offline Multimodal AI Chatbot

> A secure, entirely localized artificial intelligence assistant capable of general conversation, expert-level coding, image analysis, and document parsing—all running on your local hardware without internet dependency.

---

## ✨ Key Features

* **100% Offline & Private:** Zero data is sent to the cloud. All processing happens locally on your device.
* **Intelligent Model Routing:** Automatically detects your intent and switches between a general knowledge model and a specialized coding expert.
* **Multimodal Capabilities:** * **Vision:** Upload images and ask the AI to describe or analyze them.
    * **Documents:** Read and extract context from `.pdf`, `.txt`, `.py`, `.c`, `.java`, `.html`, and more.
* **Contextual Memory:** Remembers the flow of conversation for fluid, context-aware interactions.
* **Modern User Interface:** A sleek, dark-themed UI built with Tailwind CSS, featuring smooth typing animations, copy buttons, and Prism.js syntax highlighting for code blocks.

---

## 🛠️ Technology Stack

* **Backend:** Python 3, Flask
* **AI Engine & Inference:** Ollama
* **Document Parsing:** PyPDF
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript, Prism.js
* **AI Models:** * 🧠 `llama3.2:3b` (General logic and conversation)
  * 💻 `qwen2.5-coder:1.5b` (Specialized programming)
  * 👁️ `moondream` (Lightweight computer vision)

---

## 🚀 Complete Installation & Setup Guide

Follow these steps to get OmniBot running on any Windows, macOS, or Linux device.

### 1. Prerequisites
Before you begin, ensure you have the following installed on your system:
* **[Git](https://git-scm.com/downloads)**: To clone the repository.
* **[Python 3.8+](https://www.python.org/downloads/)**: The core runtime environment.
* **[Ollama](https://ollama.com/download)**: The local AI inference engine. 
  * *Important: Ensure the Ollama application is running in the background after installation (check your system tray or menu bar).*

### 2. Clone the Repository
Open your terminal or command prompt and clone the project to your local machine:

```bash
git clone [https://github.com/muralikarthikhugar-ai/OmniBot.git](https://github.com/muralikarthikhugar-ai/OmniBot.git)
cd OmniBot

3. Install Dependencies
It is highly recommended to use a virtual environment so these packages don't interfere with your system Python.

Create and activate a virtual environment (Optional but recommended):

Windows:

Bash
python -m venv venv
venv\Scripts\activate
macOS/Linux:

Bash
python3 -m venv venv
source venv/bin/activate
Install the required libraries:

Bash
pip install flask ollama pypdf
4. Download the AI Models
Ollama needs to download the specific models required by OmniBot to function offline. Run these commands one by one in your terminal:

Bash
ollama pull llama3.2:3b
ollama pull qwen2.5-coder:1.5b
ollama pull moondream
(Note: This step downloads roughly 4GB of model data. You only need to do this once.)

5. Run the Application
Start the Flask backend server:

Bash
python app.py
6. Launch OmniBot
Open your preferred web browser and navigate to:
http://127.0.0.1:5000

💡 Usage Guide
General Chat: Type any question into the input bar. The system will route it to Llama 3.2.

Coding Assistance: Ask the bot to "write a python script" or "debug this code". The system automatically detects coding keywords and routes the query to Qwen-Coder.

Analyze Images: Click the paperclip icon, upload a .png or .jpg, and ask a question about the image.

Read Documents: Upload a .pdf or a code file. The backend will extract the text, inject it into the AI's context window, and answer your questions based on the file's contents.

Clear Memory: Click the "Clear Chat" button in the top right corner to wipe the session memory and start a fresh conversation.

📂 Folder Structure
Plaintext
OmniBot/
│
├── app.py                 # Main Flask application and routing logic
├── uploads/               # Auto-generated directory for temporary file processing
│
├── templates/
│   └── index.html         # Main Chatbot UI
│
└── static/
    ├── css/
    │   └── style.css      # Custom scrollbars and styling
    ├── js/
    │   └── script.js      # Frontend logic (API calls, UI states, animations)
    └── images/
        ├── bot-avatar.png # AI Avatar graphic
        └── user-avatar.png# User Avatar graphic
🔧 Troubleshooting
Error: Connection refused or Could not connect to Ollama

Solution: Ensure the Ollama application is actively running on your machine.

Error: ModuleNotFoundError

Solution: Ensure your virtual environment is activated and you have run the pip install flask ollama pypdf command.

Slow Performance

Solution: First-time generation might be slow as the model loads into your RAM. Subsequent responses will be faster.