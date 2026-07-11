import { useState, useEffect, useRef } from "react";
import { askGemini } from "../services/gemini";
import ReactMarkdown from "react-markdown";

function TradeAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("tradeChat");

    return saved
      ? JSON.parse(saved)
      : [
          {
            sender: "ai",
            text: "👋 Welcome to TradeScope AI! Ask me anything about international trade.",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("tradeChat", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const quickPrompts = [
    "Who imports Indian cotton?",
    "Best countries to export spices",
    "HS Code for turmeric",
    "Top buyers for coffee",
    "Latest trade opportunities",
    "How do I export to Germany?",
  ];

  const handleAsk = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const prompt = `
You are TradeScope AI, an expert international trade consultant.

Answer professionally using Markdown.

Use this structure:

# Overview

# Key Insights

# Opportunities

# Risks

# Recommendations

Use bullet points wherever possible.

Question:
${userQuestion}
`;

      const response = await askGemini(prompt);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: response,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Something went wrong while contacting Gemini.",
        },
      ]);
    }

    setLoading(false);
  };

  const clearChat = () => {
    localStorage.removeItem("tradeChat");

    setMessages([
      {
        sender: "ai",
        text: "👋 Welcome to TradeScope AI! Ask me anything about international trade.",
      },
    ]);
  };

  return (
    <section className="assistant-page">

      <h1>🤖 AI Trade Assistant</h1>

      <div className="chat-box">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "user-message" : "ai-message"}
          >

            <div className="chat-header">
              {msg.sender === "user" ? "👤 You" : "🤖 TradeScope AI"}
            </div>

            {msg.sender === "ai" ? (
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            ) : (
              <p>{msg.text}</p>
            )}

          </div>
        ))}

        {loading && (
          <div className="ai-message">

            <div className="chat-header">
              🤖 TradeScope AI
            </div>

            <div className="typing">
              <span></span>
              <span></span>
              <span></span>
            </div>

          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="assistant-box">

        <div className="quick-prompts">
          {quickPrompts.map((item, index) => (
            <button
              key={index}
              onClick={() => setQuestion(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Example: Who imports Indian cotton?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAsk();
            }
          }}
        />

        <div className="assistant-actions">
          <button onClick={handleAsk}>
            Ask AI
          </button>

          <button
            className="clear-btn"
            onClick={clearChat}
          >
            🗑️ Clear Chat
          </button>
        </div>

      </div>

    </section>
  );
}

export default TradeAssistant;