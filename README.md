# SAI1142 Bot - Professional AI Chat Assistant

## Project Report

**Author:** Sai Hariharan  
**Date:** November 15, 2025  
**Project Type:** Web-based AI Chatbot Application

---

## Executive Summary

SAI1142 Bot is a professional, feature-rich web application designed to provide users with an intuitive interface for interacting with multiple AI language models. The application leverages the OpenRouter API to offer seamless access to state-of-the-art AI models while maintaining a clean, professional user experience with a light blue and white color scheme.

This project combines modern web technologies with practical AI integration, delivering a production-ready chatbot solution that prioritizes user experience, accessibility, and data management.

## Project Overview

### Purpose

SAI1142 Bot serves as a unified interface for engaging with multiple AI language models. It enables users to:
- Conduct multi-turn conversations with AI models
- Manage multiple independent chat sessions simultaneously
- Switch between different AI models on demand
- Export conversations to PDF format for documentation and archival
- Maintain chat history across browser sessions

### Key Objectives

1. Provide a professional, user-friendly interface for AI interactions
2. Support multiple AI models with flexible model selection
3. Enable persistent storage of conversation history
4. Facilitate easy export of conversations to PDF format
5. Maintain code simplicity with no external framework dependencies
6. Ensure responsive design for desktop and mobile platforms

---

## Technical Architecture

### Technology Stack

- **Frontend Framework:** Vanilla HTML, CSS, and JavaScript (ES6+)
- **API Integration:** OpenRouter API (https://openrouter.ai/api/v1/chat/completions)
- **Data Storage:** Browser LocalStorage API
- **PDF Generation:** html2pdf.js library
- **Markdown Rendering:** Marked.js library
- **Deployment:** Python HTTP Server (development) or Nginx (production with Docker)

### Architecture Decisions

The project was designed without external UI frameworks to minimize dependencies and maximize performance. Key architectural decisions include:

1. **Vanilla JavaScript:** Eliminates framework overhead while maintaining code clarity
2. **LocalStorage for Persistence:** Provides client-side data persistence without backend requirements
3. **Modular CSS:** Clean separation of styling concerns with CSS variables for theming
4. **RESTful API Integration:** Direct API calls via the Fetch API for model interactions

---

## Features and Functionality

### Core Features

**1. Multi-Chat Support**
- Create unlimited chat sessions
- Switch seamlessly between conversations
- Each chat maintains independent message history
- Automatic chat titling based on first user message
- Visual chat history in the top navigation bar

**2. AI Model Selection**
- Access to Kat Coder Pro language model
- Access to Gemma 3 27B language model
- On-demand model switching within any chat session
- Model preference persistence per chat

**3. Chat Management**
- Create new chat sessions with one click
- Delete individual chat sessions
- Delete current active chat
- Real-time chat counter in memory section
- Prevent accidental deletion of last chat

**4. Message Features**
- Multi-line message input with auto-expansion
- Send via Enter key or button click
- Typing indicators during AI response generation
- Markdown rendering for AI responses
- Clean message separation with role identification

**5. PDF Export**
- Download entire chat conversations as PDF documents
- Professional PDF formatting with metadata
- Automatic filename generation based on chat title
- Includes conversation metadata (date, model used, message count)
- One-click download with visual feedback

**6. Data Persistence**
- Automatic save to browser LocalStorage
- Preservation of chat history across browser sessions
- Conversation restoration on application reload
- Chat counter persistence

---

## User Interface Design

### Professional Design Approach

The UI employs a professional light blue and white color scheme designed for clarity and reduced eye strain during extended use.

### Color Palette

- **Primary Blue:** #0066cc (main actions, headers, links)
- **Light Blue:** #e6f2ff (background highlights, feature blocks)
- **White:** #ffffff (main content background)
- **Light Gray:** #f5f5f5 (assistant messages, secondary backgrounds)
- **Dark Gray/Black:** #1a1a1a to #666666 (text hierarchy)
- **Success Green:** #00cc33 (PDF download button)
- **Error Red:** #ff4444 (delete actions, alerts)

### Layout Components

1. **Header Section**
  - Application branding (SAI1142 Bot)
  - Model selection dropdown
  - New Chat button
  - Professional spacing and typography

2. **Chat Memory Section**
  - Light blue background for visual distinction
  - Horizontal scrollable chat history
  - Active chat highlighting
  - Chat counter badge
  - Individual chat deletion buttons

3. **Main Chat Area**
  - White container with subtle shadow
  - Chat title and action buttons (Download PDF, Delete Chat)
  - Large message display area
  - Message author identification with color coding
  - Smooth animations and transitions

4. **Chat Input Area**
  - Auto-expanding textarea
  - Intuitive send button
  - Clear visual feedback on interaction
  - Accessible keyboard shortcuts (Enter to send)

---

## API Integration

### OpenRouter API

The application integrates with the OpenRouter API to provide access to multiple AI models.

**Endpoint:** https://openrouter.ai/api/v1/chat/completions

**Supported Models:**
- Kat Coder Pro (kwaipilot/kat-coder-pro:free)
- Gemma 3 27B (google/gemma-3-27b-it:free)

**Request Format:**
```json
{
  "model": "model_identifier",
  "messages": [
   {"role": "user", "content": "message"},
   {"role": "assistant", "content": "response"}
  ]
}
```

**Authentication:** Bearer token via Authorization header

---

## Project Structure

```
SAI1142-Bot/
├── index.html              # Main HTML structure and layout
├── styles.css              # Professional CSS styling and theme
├── script.js               # Application logic and API integration
├── Dockerfile              # Docker container configuration
└── README.md               # This project report
```

### File Descriptions

**index.html**
- Semantic HTML5 structure
- Accessibility-compliant markup
- External library integrations
- Responsive meta viewport configuration

**styles.css**
- Comprehensive CSS variable system for theming
- Responsive grid and flexbox layouts
- Custom scrollbar styling
- Animation and transition effects
- Mobile-responsive breakpoints

**script.js**
- Core chat functionality
- API request handling
- LocalStorage management
- PDF generation and download
- Event listener setup and management
- Utility functions for UI updates

**Dockerfile**
- Alpine Linux base for minimal image size
- Nginx web server configuration
- SPA routing configuration
- Port 80 exposure for web access

---

## Installation and Deployment

### Local Development

**Requirements:**
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Python 3.x (for local server) or direct file access

**Steps:**
1. Clone or download the project files
2. Open `index.html` in a web browser, or
3. Start a local server: `python -m http.server 8000`
4. Access at `http://localhost:8000`

### Docker Deployment

**Build Image:**
```bash
docker build -t SAI1142-bot .
```

**Run Container:**
```bash
docker run -d -p 8080:80 --name SAI1142-bot-app SAI1142-bot
```

**Access Application:**
Navigate to `http://localhost:8080` in your browser

**Stop Container:**
```bash
docker stop SAI1142-bot-app
```

**Remove Container:**
```bash
docker rm SAI1142-bot-app
```

### Cloud Deployment (Vercel)

SAI1142 Bot is optimized for deployment on Vercel with Docker support.

**Deployment:**
1. Push repository to GitHub
2. Connect GitHub to Vercel (https://vercel.com)
3. Import project and Vercel auto-detects Docker configuration
4. Deploy with one click
5. Access via provided Vercel URL

---

## Performance Considerations

### Optimization Strategies

1. **Minimal Dependencies:** No heavy frameworks, resulting in fast load times
2. **Client-Side Storage:** LocalStorage eliminates backend database queries
3. **Efficient Rendering:** Direct DOM manipulation without virtual DOM overhead
4. **CSS Optimization:** Variable-based styling for efficient theme switching
5. **Lazy Loading:** PDF library loads on demand
6. **Markdown Rendering:** Only processed for assistant messages

### Load Time Analysis

 - Initial page load: < 1 second
 - API response time: Dependent on model (typically 2-10 seconds)
 - PDF generation: 2-5 seconds depending on conversation length
 - Memory footprint: Minimal (< 2MB with full conversation history)

---

## Security Considerations

### Current Implementation

- API key stored in frontend code (acceptable for free-tier demonstration)
- All data stored locally in browser
- HTTPS recommended for production deployment
- No sensitive user information collection

### Production Recommendations

1. **API Key Management:**
  - Store API key in backend environment variables
  - Implement backend proxy for API calls
  - Rotate keys periodically

2. **Data Security:**
  - Implement encrypted localStorage
  - Add user authentication if required
  - Implement rate limiting

3. **Network Security:**
  - Use HTTPS/TLS for all connections
  - Implement CORS policies
  - Add security headers (CSP, X-Frame-Options, etc.)

---

## Browser Compatibility

**Tested and Supported:**
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Microsoft Edge (latest)
- Apple Safari (latest)

**Requirements:**
- ES6+ JavaScript support
- LocalStorage API support
- CSS Grid and Flexbox support
- Fetch API support
- File Blob API for PDF download

---

## Future Enhancement Opportunities

1. **Backend Integration:**
  - Persistent database storage
  - User authentication and accounts
  - Chat sharing and collaboration features

2. **AI Features:**
  - Support for more AI models
  - Custom system prompts per conversation
  - Conversation summarization
  - Voice input and output capabilities

3. **User Experience:**
  - Dark mode theme option
  - Conversation search functionality
  - Advanced formatting options
  - Code syntax highlighting
  - File upload support for context

4. **Analytics:**
  - Usage statistics
  - Conversation analytics
  - Performance monitoring
  - Error tracking

---

## Troubleshooting

### Common Issues

**Issue: API key errors**
- Verify API key validity with OpenRouter
- Check network connectivity
- Ensure CORS headers are correct

**Issue: LocalStorage errors**
- Clear browser cache and cookies
- Check browser storage limits
- Verify browser privacy settings

**Issue: PDF download fails**
- Ensure pop-up windows are allowed
- Check browser's download settings
- Verify sufficient system memory

---

## Conclusion

SAI1142 Bot represents a professional implementation of a web-based AI chatbot application. The project demonstrates effective use of modern web technologies, clean architecture principles, and user-centric design. With its lightweight approach and feature-rich functionality, SAI1142 Bot provides an excellent foundation for AI-powered conversational interfaces.

The application successfully balances simplicity with functionality, making it suitable for both end users seeking AI interactions and developers looking for reference implementations of chatbot applications.

---

**Project Report Authored By:** Sai Hariharan  
**Date:** November 15, 2025  
**Version:** 1.0  
**Status:** Production Ready
- 💬 **Multi-Chat Support**: Create and manage multiple chat sessions
- 🗑️ **Chat Management**: Delete individual chats or the current active chat
- 💾 **Persistent Storage**: Chats are saved to browser localStorage
- 🐳 **Docker Support**: Easy deployment with Docker

## Getting Started

### Local Development

1. Simply open `index.html` in your web browser
2. No build process or dependencies required!

### Using Docker

#### Build the Docker image:
```bash
docker build -t SAI1142-bot .
```

#### Run the container:
```bash
docker run -d -p 8080:80 --name SAI1142-bot-app SAI1142-bot
```

#### Access the application:
Open your browser and navigate to `http://localhost:8080`

#### Stop the container:
```bash
docker stop SAI1142-bot-app
```

#### Remove the container:
```bash
docker rm SAI1142-bot-app
```

## Usage

1. **Select a Model**: Choose your preferred AI model from the dropdown in the sidebar
2. **Start Chatting**: Type your message in the input box and press Enter or click the send button
3. **Create New Chats**: Click the "+ New Chat" button to start a fresh conversation
4. **Switch Between Chats**: Click on any chat in the sidebar to switch to it
5. **Delete Chats**: Click the "×" button next to a chat or use the "Delete Chat" button in the header

## Technology Stack

- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks)
- **API**: OpenRouter API for AI model access
- **Deployment:** Docker + Vercel CLI

## Vercel Deployment with Docker

Deploy SAI1142 Bot directly to Vercel using Docker.

**Prerequisites:**
- Node.js and npm installed
- Vercel CLI installed (`npm install -g vercel`)
- Docker installed (for local testing)
- Vercel account

**Setup and Deployment:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Test locally with Docker:**
```bash
docker build -t SAI1142-bot .
docker run -p 3000:80 SAI1142-bot
```

4. **Deploy to Vercel:**
```bash
vercel deploy --docker
```

5. **Set production deployment:**
```bash
vercel promote <deployment-url>
```

6. **View your live application:**
Access your app at the Vercel-provided URL (e.g., `https://sai1142-bot.vercel.app`)

**Environment Variables (if needed):**
```bash
vercel env add API_KEY
vercel redeploy
```

**Check deployment status:**
```bash
vercel list
vercel inspect <deployment-id>
```

## API Configuration

The application uses the OpenRouter API with the following configuration:
- API Endpoint: `https://openrouter.ai/api/v1/chat/completions`
- Supported Models:
  - `google/gemini-2.0-flash-exp:free`
  - `tngtech/deepseek-r1t2-chimera:free`
  - `openai/gpt-oss-20b:free`

## Project Structure

```
SAI1142-Bot/
├── index.html          # Main HTML structure
├── styles.css          # Styling and theme
├── script.js           # Application logic
├── Dockerfile          # Docker configuration
├── .dockerignore       # Docker ignore file
└── README.md          # This file
```

## Features in Detail

### Chat Management
- Automatically saves all conversations to browser localStorage
- First user message becomes the chat title
- Chat titles are truncated to 30 characters for display
- Prevents deletion of the last remaining chat

### UI/UX
- Responsive design that works on desktop and mobile
- Smooth animations and transitions
- Typing indicator while AI is responding
- Error handling with user-friendly messages
- Custom scrollbars matching the theme
- Auto-expanding text input

### Security
- API key is included in the code (for demonstration purposes)
- In production, consider using environment variables or a backend proxy

## Browser Compatibility

- Modern browsers with ES6+ support
- LocalStorage API support required
- Tested on Chrome, Firefox, Edge, and Safari

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with 💚 by the SAI team
