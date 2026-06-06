import os
from flask import Flask, render_template, request, jsonify
import ollama
from pypdf import PdfReader

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'

if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

# ==========================================
# 🛠️ SYSTEM PROMPT 🛠️
# ==========================================
SYSTEM_PROMPT = """You are an advanced, helpful offline AI assistant. Your name is "OMNIBOT AI" An Offline Multi-Expert AI System. 
You are an expert in computer science, coding, and general knowledge.
Always provide clear, well-formatted answers. Use markdown for code.
only give answers how much you need to answer the question, don't add extra info."""
# ==========================================

chat_history = [{'role': 'system', 'content': SYSTEM_PROMPT}]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    global chat_history
    user_input = request.form.get('message', '')
    file = request.files.get('file')
    
    # --- 1. HANDLE UPLOADS (IMAGES & DOCUMENTS) ---
    if file and file.filename != '':
        ext = file.filename.lower().split('.')[-1]
        
        # A. Image Handling (Vision)
        if ext in ['png', 'jpg', 'jpeg']:
            file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
            file.save(file_path)
            
            # Send immediately to Moondream
            res = ollama.chat(
                model='moondream', 
                messages=[{'role': 'user', 'content': user_input, 'images': [file_path]}]
            )
            bot_response = res['message']['content']
            
            # FIX: Save the interaction to memory, but hide the raw image file 
            # so the text-only models (Llama/Qwen) don't crash later!
            chat_history.append({'role': 'user', 'content': f"[User attached an image] {user_input}"})
            chat_history.append({'role': 'assistant', 'content': bot_response})
            
            return jsonify({'response': bot_response})

        # B. Document Handling (Text Extraction)
        doc_text = ""
        try:
            if ext == 'pdf':
                reader = PdfReader(file)
                for page in reader.pages:
                    doc_text += page.extract_text() + "\n"
            elif ext in ['txt', 'py', 'java', 'cpp', 'html', 'css', 'js', 'c']:
                doc_text = file.read().decode('utf-8')
            
            if doc_text:
                user_input = f"CONTEXT FROM UPLOADED FILE:\n{doc_text}\n\nUSER QUESTION: {user_input}"
        except Exception as e:
            return jsonify({'response': f"Error reading file: {str(e)}"}), 500

    # --- 2. HANDLE NORMAL CHAT & MEMORY ---
    chat_history.append({'role': 'user', 'content': user_input})
    
    # FIX: Keep memory light but alternating properly (System Prompt + Last 8 interactions)
    if len(chat_history) > 9:
        chat_history = [chat_history[0]] + chat_history[-8:]

    # --- 3. MODEL ROUTER ---
    coding_keywords = ['code', 'python', 'java', 'html', 'script', 'debug', 'function']
    model_to_use = 'qwen2.5-coder:1.5b' if any(k in user_input.lower() for k in coding_keywords) else 'llama3.2:3b'

    try:
        # Send full memory history to Ollama
        res = ollama.chat(model=model_to_use, messages=chat_history)
        bot_response = res['message']['content']
        
        # Save bot response to memory
        chat_history.append({'role': 'assistant', 'content': bot_response})
        return jsonify({'response': bot_response})
        
    except Exception as e:
        return jsonify({'response': f"Ollama Error: {str(e)}"}), 500

@app.route('/clear', methods=['POST'])
def clear_chat():
    global chat_history
    chat_history = [{'role': 'system', 'content': SYSTEM_PROMPT}]
    return jsonify({'status': 'cleared'})

if __name__ == '__main__':
    # FIX: use_reloader=False stops Flask from restarting and wiping memory when an upload happens
    app.run(debug=True, use_reloader=False)
    