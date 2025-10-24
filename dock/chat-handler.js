// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const modelName = urlParams.get('model') || 'TinyLlama 1.1B';
const modelStage = urlParams.get('stage') || 'LUMANARA';

// DOM elements
const modelNameElement = document.getElementById('modelName');
const modelStatusElement = document.getElementById('modelStatus');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const closeBtn = document.getElementById('closeBtn');

// Set model name
modelNameElement.textContent = modelName;

// Conversation history
let conversationHistory = [];
let pipeline = null;
let isModelLoading = true;

// Initialize model
async function initializeModel() {
    try {
        modelStatusElement.textContent = 'Downloading model... This may take a few minutes on first run.';
        modelStatusElement.className = 'model-status loading';

        // Import transformers.js dynamically
        const { pipeline: createPipeline } = await import('@xenova/transformers');

        // For demo purposes, use a text-generation model
        // TinyLlama equivalent in transformers.js
        modelStatusElement.textContent = 'Loading model into memory...';

        pipeline = await createPipeline(
            'text-generation',
            'Xenova/TinyLlama-1.1B-Chat-v1.0',
            {
                quantized: true, // Use quantized version for better performance
            }
        );

        modelStatusElement.textContent = 'Ready " Model loaded successfully';
        modelStatusElement.className = 'model-status ready';
        isModelLoading = false;

        // Enable input
        messageInput.disabled = false;
        sendBtn.disabled = false;
        messageInput.focus();

        // Clear welcome message and show ready message
        messagesContainer.innerHTML = '';
        addMessage('assistant', `Hello! I'm ${modelName}, running locally on your device. How can I help you today?`);

    } catch (error) {
        console.error('Error loading model:', error);
        modelStatusElement.textContent = `Error: ${error.message}`;
        modelStatusElement.className = 'model-status';

        messagesContainer.innerHTML = '';
        addMessage('assistant', `Sorry, I encountered an error loading the model: ${error.message}. Please try again or select a different model.`);
    }
}

// Add message to chat
function addMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const labelDiv = document.createElement('div');
    labelDiv.className = 'message-label';
    labelDiv.textContent = role === 'user' ? 'YOU' : modelName.toUpperCase();

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.textContent = content;

    messageDiv.appendChild(labelDiv);
    messageDiv.appendChild(bubbleDiv);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Add loading indicator
function addLoadingIndicator() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message assistant';
    loadingDiv.id = 'loading-indicator';

    const labelDiv = document.createElement('div');
    labelDiv.className = 'message-label';
    labelDiv.textContent = modelName.toUpperCase();

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';

    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'loading-indicator';
    indicatorDiv.innerHTML = '<div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>';

    bubbleDiv.appendChild(indicatorDiv);
    loadingDiv.appendChild(labelDiv);
    loadingDiv.appendChild(bubbleDiv);
    messagesContainer.appendChild(loadingDiv);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Remove loading indicator
function removeLoadingIndicator() {
    const loadingIndicator = document.getElementById('loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.remove();
    }
}

// Generate response
async function generateResponse(userMessage) {
    try {
        addLoadingIndicator();

        // Build conversation context
        let prompt = '';
        conversationHistory.forEach(msg => {
            if (msg.role === 'user') {
                prompt += `User: ${msg.content}\n`;
            } else {
                prompt += `Assistant: ${msg.content}\n`;
            }
        });
        prompt += `User: ${userMessage}\nAssistant:`;

        // Generate response
        const output = await pipeline(prompt, {
            max_new_tokens: 150,
            temperature: 0.7,
            do_sample: true,
            top_p: 0.9,
        });

        removeLoadingIndicator();

        // Extract the generated text
        let responseText = output[0].generated_text;

        // Try to extract just the assistant's response
        const assistantPrefix = 'Assistant:';
        const lastAssistantIndex = responseText.lastIndexOf(assistantPrefix);
        if (lastAssistantIndex !== -1) {
            responseText = responseText.substring(lastAssistantIndex + assistantPrefix.length).trim();
        }

        // Clean up the response
        responseText = responseText.split('\n')[0].trim();
        if (!responseText) {
            responseText = "I'm still learning. Could you rephrase that?";
        }

        // Add to conversation history
        conversationHistory.push({ role: 'assistant', content: responseText });

        // Display response
        addMessage('assistant', responseText);

    } catch (error) {
        console.error('Error generating response:', error);
        removeLoadingIndicator();
        addMessage('assistant', 'Sorry, I encountered an error generating a response. Please try again.');
    }
}

// Handle send message
async function handleSendMessage() {
    const message = messageInput.value.trim();
    if (!message || isModelLoading) return;

    // Add user message
    addMessage('user', message);
    conversationHistory.push({ role: 'user', content: message });

    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';

    // Disable input while generating
    messageInput.disabled = true;
    sendBtn.disabled = true;

    // Generate response
    await generateResponse(message);

    // Re-enable input
    messageInput.disabled = false;
    sendBtn.disabled = false;
    messageInput.focus();
}

// Event listeners
sendBtn.addEventListener('click', handleSendMessage);

messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
});

// Auto-resize textarea
messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = messageInput.scrollHeight + 'px';
});

closeBtn.addEventListener('click', () => {
    window.close();
});

// Initialize the model when page loads
initializeModel();
