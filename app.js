// Predefined Knowledge Base (Same intents as chatbot.py for O(1) lookup)
const responses = {
    // Greetings
    "hello": "Hi there! Welcome to DecodeLabs. How can I help you today?",
    "hi": "Hello! Hope you're doing well. What can I do for you?",
    "hey": "Hey! How's it going? Ask me anything!",
    
    // General Info
    "how are you": "I'm doing great, thank you for asking! Ready to help you with your queries.",
    "who are you": "I am a Rule-Based AI Chatbot created for the DecodeLabs AI Internship (Project 1).",
    "creator": "I was built by a talented AI Intern at DecodeLabs!",
    
    // Specific Project Info
    "decodelabs": "DecodeLabs is an innovative organization providing advanced tech training and industrial kits.",
    "project": "This is Project 1: A deterministic Rule-Based Chatbot built to master control flow and dictionary lookups.",
    
    // Help Menu
    "help": "You can ask me about:<br>• Greetings (<strong>'hello'</strong>, <strong>'hi'</strong>, <strong>'hey'</strong>)<br>• DecodeLabs (<strong>'decodelabs'</strong>)<br>• This project (<strong>'project'</strong>)<br>• General (<strong>'how are you'</strong>, <strong>'who are you'</strong>, <strong>'creator'</strong>)<br>• Exit (<strong>'exit'</strong>, <strong>'bye'</strong>)"
};

const exitCommands = new Set(["exit", "bye", "quit"]);
const defaultFallback = "I'm sorry, I don't understand that command. Type <strong>'help'</strong> to see a list of valid commands.";

// DOM Elements
const chatMessages = document.getElementById("chat-messages-container");
const chatForm = document.getElementById("chat-form");
const userInputInput = document.getElementById("user-input");
const typingIndicator = document.getElementById("typing-indicator");
const clearChatBtn = document.getElementById("clear-chat-btn");
const toggleSidebarBtn = document.getElementById("toggle-sidebar-btn");
const sidebar = document.getElementById("info-sidebar");

// Initialize Chat on Load
document.addEventListener("DOMContentLoaded", () => {
    showWelcomeMessage();
    
    // Auto-focus the input box
    userInputInput.focus();
});

// Event Listeners
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserInput();
});

clearChatBtn.addEventListener("click", () => {
    chatMessages.innerHTML = "";
    showWelcomeMessage();
    userInputInput.disabled = false;
    userInputInput.placeholder = "Type a command (e.g. 'hello', 'decodelabs', 'help')...";
    userInputInput.focus();
});

// Toggle Sidebar for Desktop & Mobile layout drawer
toggleSidebarBtn.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle("active");
    } else {
        sidebar.classList.toggle("collapsed");
    }
});

// Close sidebar on mobile when clicking outside
document.addEventListener("click", (e) => {
    if (window.innerWidth <= 768 && 
        !sidebar.contains(e.target) && 
        !toggleSidebarBtn.contains(e.target) && 
        sidebar.classList.contains("active")) {
        sidebar.classList.remove("active");
    }
});

// Core Logic Functions
function showWelcomeMessage() {
    appendMessage(
        "bot",
        "Hello! I am DecodeBot, your rule-based AI Assistant. Fulfilling Project 1 guidelines, I run on a deterministic O(1) dictionary structure. Ask me anything or type <strong>'help'</strong> to view valid commands!"
    );
}

function handleUserInput() {
    const rawValue = userInputInput.value;
    // Sanitization: case normalization and trim spacing
    const cleanValue = rawValue.trim().toLowerCase();
    
    if (!cleanValue) return;
    
    // Add user bubble
    appendMessage("user", rawValue);
    userInputInput.value = "";
    
    // Check for exit strategy
    if (exitCommands.has(cleanValue)) {
        appendMessage("bot", "Goodbye! Chat ended. Click the trash icon in the header to restart the conversation.");
        userInputInput.placeholder = "Chat session closed. Reset to chat again.";
        userInputInput.disabled = true;
        return;
    }
    
    // Show typing simulation
    showTyping(true);
    
    // Simulate thinking delay (400ms - 800ms) for dynamic feeling
    const delay = Math.random() * 400 + 400;
    setTimeout(() => {
        showTyping(false);
        // O(1) Dictionary Lookup
        const botResponse = responses[cleanValue] || defaultFallback;
        appendMessage("bot", botResponse);
    }, delay);
}

function appendMessage(sender, text) {
    const msgRow = document.createElement("div");
    msgRow.classList.add("msg-row", sender);
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    if (sender === "bot") {
        msgRow.innerHTML = `
            <div class="msg-avatar">
                <i class="fa-solid fa-robot"></i>
            </div>
            <div class="msg-bubble">
                ${text}
                <span class="msg-timestamp">${time}</span>
            </div>
        `;
    } else {
        msgRow.innerHTML = `
            <div class="msg-bubble">
                ${escapeHTML(text)}
                <span class="msg-timestamp">${time}</span>
            </div>
        `;
    }
    
    chatMessages.appendChild(msgRow);
    scrollToBottom();
}

function showTyping(show) {
    typingIndicator.style.display = show ? "flex" : "none";
    scrollToBottom();
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
