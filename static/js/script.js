let controller;

// --- FILE PREVIEW LOGIC ---
document.getElementById('file-input').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const container = document.getElementById('preview-container');
    const imgPrev = document.getElementById('image-preview');
    const nameLabel = document.getElementById('file-name');

    container.classList.remove('hidden');
    nameLabel.innerText = file.name;

    if (file.type.startsWith('image/')) {
        imgPrev.src = URL.createObjectURL(file);
        imgPrev.classList.remove('hidden');
    } else {
        imgPrev.classList.add('hidden'); // Document files just show the name
    }
});

function clearPreview() {
    document.getElementById('file-input').value = "";
    document.getElementById('preview-container').classList.add('hidden');
}

// --- MAIN CHAT LOGIC ---
async function sendMessage() {
    const input = document.getElementById('user-msg');
    const fileInput = document.getElementById('file-input');
    const chatBox = document.getElementById('chat-box');
    const thinking = document.getElementById('thinking');
    const stopBtn = document.getElementById('stop-btn');
    const sendBtn = document.getElementById('send-btn');
    
    const message = input.value.trim();

    if (!message && !fileInput.files[0]) return; // Stop if completely empty

    // 1. Display User Message visually
    let displayMsg = message;
    if (fileInput.files[0]) {
        displayMsg += `\n[Attached File: ${fileInput.files[0].name}]`;
    }
    appendMessage('user', displayMsg);
    
    // Clear input fields immediately
    input.value = '';

    // 2. Prepare Data for Backend
    const formData = new FormData();
    formData.append('message', message);
    if (fileInput.files[0]) {
        formData.append('file', fileInput.files[0]);
    }

    // 3. Update UI State
    thinking.classList.remove('hidden');
    stopBtn.classList.remove('hidden');
    sendBtn.classList.add('hidden');
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Hide the file preview box now that it's sent
    clearPreview();

    // 4. Send Request
    controller = new AbortController();
    try {
        const response = await fetch('/chat', {
            method: 'POST',
            body: formData,
            signal: controller.signal
        });

        const data = await response.json();
        appendMessage('bot', data.response);
        
    } catch (err) {
        if (err.name === 'AbortError') {
            appendMessage('bot', '_Generation stopped by user._');
        } else {
            appendMessage('bot', '⚠️ Error: Connection to backend failed. Is Ollama running?');
        }
    } finally {
        // Reset UI State
        thinking.classList.add('hidden');
        stopBtn.classList.add('hidden');
        sendBtn.classList.remove('hidden');
    }
}

// --- MESSAGE RENDERING ---
function appendMessage(role, text) {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.className = `w-full flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;

    // Avatars
    const avatar = role === 'user' ? '/static/images/user-avatar.png' : '/static/images/bot-avatar.png';
    const bgColor = role === 'user' ? 'bg-[#303134]' : 'bg-[#1e1f20] border border-gray-700';

    // HTML Structure
    msgDiv.innerHTML = `
        <div class="flex items-start space-x-3 max-w-3xl w-full ${role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}">
            <img src="${avatar}" class="w-8 h-8 rounded-full mt-1 object-cover" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><circle cx=\\'50\\' cy=\\'50\\' r=\\'50\\' fill=\\'gray\\'/></svg>'">
            <div class="${bgColor} p-4 rounded-2xl shadow-sm relative group w-full overflow-hidden">
                <div class="text-sm leading-relaxed whitespace-pre-wrap break-words">${escapeHTML(text)}</div>
                ${role === 'bot' ? `
                    <button onclick="copyText(this)" class="mt-3 bg-[#2a2b2e] px-2 py-1 rounded text-[11px] text-gray-400 hover:text-white transition-all">
                        <i class="fas fa-copy"></i> Copy
                    </button>` : ''}
            </div>
        </div>
    `;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Highlight Code
    if (window.Prism) Prism.highlightAll();
}

// Escape HTML to prevent injection, but allow basic formatting
function escapeHTML(str) {
    return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- UTILITIES ---
function copyText(btn) {
    const textContainer = btn.parentElement.querySelector('div');
    navigator.clipboard.writeText(textContainer.innerText);
    
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check text-green-400"></i> Copied!';
    setTimeout(() => { btn.innerHTML = original; }, 2000);
}

document.getElementById('stop-btn').onclick = () => {
    if (controller) controller.abort();
};

async function clearChat() {
    if (!confirm("Clear memory and reset the chat?")) return;
    await fetch('/clear', { method: 'POST' });
    document.getElementById('chat-box').innerHTML = `
        <div class="w-full max-w-3xl text-center mt-20 text-gray-500">
            <i class="fas fa-broom text-4xl mb-4 opacity-20"></i>
            <p>Chat memory cleared.</p>
        </div>`;
}