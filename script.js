// Configuration
const API_KEY = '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';
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// State Management
let chats = [];
let currentChatId = null;
let chatCounter = 0;

// DOM Elements
const newChatBtn = document.getElementById('newChatBtn');
const sendBtn = document.getElementById('sendBtn');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const chatList = document.getElementById('chatList');
const modelSelect = document.getElementById('modelSelect');
const chatTitle = document.getElementById('chatTitle');
const deleteChatBtn = document.getElementById('deleteChatBtn');
const downloadBtn = document.getElementById('downloadBtn');
const memoryCounter = document.getElementById('memoryCounter');

// Initialize
loadChatsFromStorage();
if (chats.length === 0) {
    createNewChat();
}

// Event Listeners
newChatBtn.addEventListener('click', createNewChat);
sendBtn.addEventListener('click', sendMessage);
deleteChatBtn.addEventListener('click', deleteCurrentChat);
downloadBtn.addEventListener('click', downloadChatAsPDF);

messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = messageInput.scrollHeight + 'px';
});

modelSelect.addEventListener('change', () => {
    if (currentChatId) {
        const chat = chats.find(c => c.id === currentChatId);
        if (chat) {
            chat.model = modelSelect.value;
            saveChatsToStorage();
        }
    }
});

// Utility Functions (defined early to avoid reference errors)
function updateMemoryCounter() {
    if (memoryCounter) {
        memoryCounter.textContent = chats.length;
    }
}

function scrollToBottom() {
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 0);
}

// Functions
function createNewChat() {
    chatCounter++;
    const newChat = {
        id: Date.now(),
        name: `Chat ${chatCounter}`,
        messages: [],
        model: modelSelect.value,
        createdAt: new Date().toISOString()
    };
    
    chats.unshift(newChat);
    saveChatsToStorage();
    renderChatList();
    switchToChat(newChat.id);
}

function switchToChat(chatId) {
    currentChatId = chatId;
    const chat = chats.find(c => c.id === chatId);
    
    if (!chat) return;
    
    // Update UI
    modelSelect.value = chat.model;
    chatTitle.textContent = chat.name;
    deleteChatBtn.style.display = 'block';
        downloadBtn.style.display = 'block';
        updateMemoryCounter();
    
    // Render messages
    renderMessages(chat.messages);
    
    // Update active state in chat list
    document.querySelectorAll('.chat-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.chatId) === chatId) {
            item.classList.add('active');
        }
    });
}

function renderChatList() {
    chatList.innerHTML = '';
    
    chats.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        chatItem.dataset.chatId = chat.id;
        
        const chatName = document.createElement('span');
        chatName.className = 'chat-item-name';
        chatName.textContent = chat.name;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'chat-item-delete';
        deleteBtn.textContent = '✕';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteChat(chat.id);
        };
        
        chatItem.appendChild(chatName);
        chatItem.appendChild(deleteBtn);
        
        chatItem.onclick = () => switchToChat(chat.id);
        
        chatList.appendChild(chatItem);
        updateMemoryCounter();
    });
}

function renderMessages(messages) {
    chatMessages.innerHTML = '';
    
    if (messages.length === 0) {
        chatMessages.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-content">
                    <h2>Welcome to SAIDeep Bot</h2>
                    <p>Your intelligent AI assistant powered by cutting-edge language models.</p>
            </div>
        `;
        return;
    }
    
    messages.forEach(msg => {
        addMessageToUI(msg.role, msg.content);
    });
    
    scrollToBottom();
}

function addMessageToUI(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const header = document.createElement('div');
    header.className = 'message-header';
    header.textContent = role === 'user' ? 'You' : 'SAI1142 Bot';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Render markdown for assistant messages, plain text for user messages
    if (role === 'assistant' && typeof marked !== 'undefined') {
        contentDiv.innerHTML = marked.parse(content);
    } else {
        contentDiv.textContent = content;
    }
    
    messageDiv.appendChild(header);
    messageDiv.appendChild(contentDiv);
    
    // Remove welcome message if exists
    const welcomeMsg = chatMessages.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function addTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant typing-indicator-msg';
    typingDiv.innerHTML = `
        <div class="message-header">SAI1142 Bot</div>
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
}

function removeTypingIndicator() {
    const typingIndicator = chatMessages.querySelector('.typing-indicator-msg');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

async function sendMessage() {
    const message = messageInput.value.trim();
    
    if (!message || !currentChatId) {
        console.warn('Cannot send message: missing content or chat ID');
        return;
    }
    
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat) {
        console.error('Chat not found');
        return;
    }
    
    console.log('Sending message:', message);
    
    // Add user message
    chat.messages.push({
        role: 'user',
        content: message
    });
    
    addMessageToUI('user', message);
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Update chat name if it's the first message
    if (chat.messages.length === 1) {
        chat.name = message.substring(0, 30) + (message.length > 30 ? '...' : '');
        chatTitle.textContent = chat.name;
        renderChatList();
    }
    
    saveChatsToStorage();
    
    // Disable input while processing
    sendBtn.disabled = true;
    messageInput.disabled = true;
    
    const typingIndicator = addTypingIndicator();
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.href,
                'X-Title': 'SAI1142 Bot'
            },
            body: JSON.stringify({
                model: chat.model,
                messages: chat.messages
            })
        });
        
        console.log('API Response status:', response.status);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('API Response data:', data);
        
        const assistantMessage = data.choices[0].message.content;
        
        removeTypingIndicator();
        
        // Add assistant message
        chat.messages.push({
            role: 'assistant',
            content: assistantMessage
        });
        
        addMessageToUI('assistant', assistantMessage);
        saveChatsToStorage();
        
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        
        const errorMessage = `Sorry, I encountered an error: ${error.message}. Please try again.`;
        addMessageToUI('assistant', errorMessage);
        
        // Add error to chat history
        chat.messages.push({
            role: 'assistant',
            content: errorMessage
        });
        saveChatsToStorage();
    } finally {
        sendBtn.disabled = false;
        messageInput.disabled = false;
        messageInput.focus();
    }
}

function deleteChat(chatId) {
    if (chats.length === 1) {
        alert('Cannot delete the last chat. Create a new one first.');
        return;
    }
    
    const index = chats.findIndex(c => c.id === chatId);
    if (index === -1) return;
    
    chats.splice(index, 1);
    saveChatsToStorage();
    renderChatList();
    
    // Switch to another chat if current was deleted
    if (currentChatId === chatId) {
        switchToChat(chats[0].id);
    }
}

function deleteCurrentChat() {
    if (!currentChatId) return;
    
    if (confirm('Are you sure you want to delete this chat?')) {
        deleteChat(currentChatId);
    }
}

function downloadChatAsPDF() {
    if (!currentChatId) return;
    
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat || chat.messages.length === 0) {
        alert('No messages to download');
        return;
    }
    
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Generating PDF...';
    
    try {
        const element = document.createElement('div');
        element.style.padding = '20px';
        element.style.fontFamily = 'Arial, sans-serif';
        element.style.color = '#333';
        element.style.backgroundColor = '#fff';
        element.style.lineHeight = '1.6';
        
        // Header
        const header = document.createElement('h1');
        header.textContent = 'SAI1142 Bot - Chat Conversation';
        header.style.color = '#0066cc';
        header.style.borderBottom = '2px solid #0066cc';
        header.style.paddingBottom = '10px';
        element.appendChild(header);
        
        // Metadata
        const metadata = document.createElement('div');
        metadata.style.color = '#666';
        metadata.style.fontSize = '12px';
        metadata.style.marginBottom = '20px';
        metadata.innerHTML = `
            <p><strong>Chat Title:</strong> ${chat.name}</p>
            <p><strong>Model Used:</strong> ${chat.model}</p>
            <p><strong>Date:</strong> ${new Date(chat.createdAt).toLocaleString()}</p>
            <p><strong>Messages:</strong> ${chat.messages.length}</p>
        `;
        element.appendChild(metadata);
        
        // Divider
        const divider = document.createElement('hr');
        divider.style.border = 'none';
        divider.style.borderTop = '1px solid #ddd';
        divider.style.margin = '20px 0';
        element.appendChild(divider);
        
        // Messages
        chat.messages.forEach((msg, index) => {
            const messageDiv = document.createElement('div');
            messageDiv.style.marginBottom = '15px';
            messageDiv.style.padding = '10px';
            messageDiv.style.borderRadius = '4px';
            
            if (msg.role === 'user') {
                messageDiv.style.backgroundColor = '#e6f2ff';
                messageDiv.style.borderLeft = '4px solid #0066cc';
            } else {
                messageDiv.style.backgroundColor = '#f5f5f5';
                messageDiv.style.borderLeft = '4px solid #999';
            }
            
            const header = document.createElement('div');
            header.innerHTML = `<strong>${msg.role === 'user' ? 'You' : 'SAI1142 Bot'}:</strong>`;
            header.style.marginBottom = '8px';
            header.style.color = msg.role === 'user' ? '#0066cc' : '#333';
            messageDiv.appendChild(header);
            
            const content = document.createElement('div');
            content.textContent = msg.content;
            content.style.whiteSpace = 'pre-wrap';
            content.style.wordBreak = 'break-word';
            messageDiv.appendChild(content);
            
            element.appendChild(messageDiv);
        });
        
        // Footer
        const footer = document.createElement('div');
        footer.style.marginTop = '30px';
        footer.style.borderTop = '1px solid #ddd';
        footer.style.paddingTop = '20px';
        footer.style.color = '#666';
        footer.style.fontSize = '12px';
        footer.innerHTML = `
            <p>Generated by SAI1142 Bot</p>
            <p>${new Date().toLocaleString()}</p>
        `;
        element.appendChild(footer);
        
        const opt = {
            margin: 10,
            filename: `${chat.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };
        
        html2pdf().set(opt).from(element).save();
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF: ' + error.message);
    } finally {
        downloadBtn.disabled = false;
        downloadBtn.textContent = 'Download PDF';
    }
}

function saveChatsToStorage() {
    try {
        localStorage.setItem('mechabot_chats', JSON.stringify(chats));
        localStorage.setItem('mechabot_counter', chatCounter.toString());
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadChatsFromStorage() {
    try {
        const savedChats = localStorage.getItem('mechabot_chats');
        const savedCounter = localStorage.getItem('mechabot_counter');
        
        if (savedChats) {
            chats = JSON.parse(savedChats);
            renderChatList();
            
            if (chats.length > 0) {
                switchToChat(chats[0].id);
            }
        }
        
        if (savedCounter) {
            chatCounter = parseInt(savedCounter);
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        chats = [];
    }
}
