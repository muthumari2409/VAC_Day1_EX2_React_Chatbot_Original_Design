
import React, { useEffect, useRef, useState } from 'react'
import './App.css'

const welcome = {
  id: 1,
  sender: 'bot',
  text: "Hello there! I'm your chat assistant. Type a message below to get started."
}

function getDemoAnswer(question) {
  const q = question.toLowerCase()

  if (q.includes('react')) {
    return 'React is a JavaScript library used to build interactive user interfaces.'
  }

  if (q.includes('hello') || q.includes('hi')) {
    return 'Hello! How can I help you today?'
  }

  if (q.includes('your name')) {
    return "I'm your AI Chat Assistant, a simple frontend chatbot demo."
  }

  if (q.includes('help')) {
    return 'Sure! Type your question in the message box and press Send.'
  }

  return `Thanks for your message: “${question}”. This is a sample response from the chatbot demo.`
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([welcome])
  const [isTyping, setIsTyping] = useState(false)
  const [typingText, setTypingText] = useState('')

  const endRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typingText])

  useEffect(() => {
    return () => window.clearInterval(timerRef.current)
  }, [])

  const sendMessage = () => {
    const question = input.trim()

    if (!question || isTyping) return

    setMessages(old => [
      ...old,
      {
        id: Date.now(),
        sender: 'user',
        text: question
      }
    ])

    setInput('')
    setIsTyping(true)
    setTypingText('')

    const answer = getDemoAnswer(question)
    let i = 0

    window.clearInterval(timerRef.current)

    timerRef.current = window.setInterval(() => {
      i += 1
      setTypingText(answer.slice(0, i))

      if (i >= answer.length) {
        window.clearInterval(timerRef.current)

        setMessages(old => [
          ...old,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: answer
          }
        ])

        setTypingText('')
        setIsTyping(false)
      }
    }, 22)
  }

  const clearChat = () => {
    window.clearInterval(timerRef.current)
    setMessages([welcome])
    setTypingText('')
    setIsTyping(false)
    setInput('')
  }

  return (
    <main className="app">

      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">AI</span>

          <span>
            <strong>AI Assistant</strong>
            <small>React Chat Interface</small>
          </span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">

          <div className="eyebrow">
            VAC · DAY 1 · EXERCISE 2
          </div>

          <h1>How can we help you?</h1>

          <p>
            Open the chat assistant and type a message to start a conversation.
          </p>

          <button
            className="start-btn"
            onClick={() => setIsOpen(true)}
          >
            Start chatting
          </button>

        </div>
      </section>

      {isOpen && (
        <aside className="chat-panel">

          <header className="chat-header">

            <div className="avatar">AI</div>

            <div className="chat-title">
              <strong>AI Assistant</strong>
              <span><i /> Online</span>
            </div>

            <button
              className="header-btn"
              onClick={clearChat}
              aria-label="Clear chat"
            >
              ↻
            </button>

            <button
              className="header-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>

          </header>

          <div className="messages">

            {messages.length === 1 && messages[0].id === 1 ? (

              <div className="welcome-screen">

                <div className="welcome-icon">✦</div>

                <h2>Hello there!</h2>

                <p>
                  I'm your chat assistant. Type a message
                  below to get started.
                </p>

                <button
                  className="suggestion-btn"
                  onClick={() => setInput('What is React?')}
                >
                  What is React?
                </button>

              </div>

            ) : (

              messages.map(m => (
                <div
                  key={m.id}
                  className={`message ${m.sender}`}
                >
                  {m.sender === 'bot' && (
                    <span className="bot-dot">✦</span>
                  )}

                  <div className="bubble">
                    {m.text}
                  </div>
                </div>
              ))

            )}

            {isTyping && (
              <div className="message bot">
                <span className="bot-dot">✦</span>
                <div className="bubble">
                  {typingText || '...'}
                </div>
              </div>
            )}

            <div ref={endRef} />

          </div>

          <form
            className="composer"
            onSubmit={e => {
              e.preventDefault()
              sendMessage()
            }}
          >

            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              aria-label="Type your message"
            />

            <button
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              ➤
            </button>

          </form>

          <div className="caption">
            Demo interface · Sample responses
          </div>

        </aside>
      )}

      {!isOpen && (
        <button
          className="launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open chat"
        >
          ×
        </button>
      )}

    </main>
  )
}
