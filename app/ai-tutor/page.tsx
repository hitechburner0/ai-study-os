"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "👋 Hello Rohit! I am your AI Tutor.\n\nAsk me anything about your studies.",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    const currentQuestion = question;

    setQuestion("");

    try {
      const response = await fetch("/api/ask-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: currentQuestion,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.answer,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <main className="flex flex-col h-screen bg-slate-100">

      {/* Header */}

      <div className="bg-white border-b shadow-sm">

        <div className="max-w-5xl mx-auto flex items-center justify-between p-5">

          <div>

            <h1 className="text-3xl font-bold text-blue-600">
              🤖 AI Tutor
            </h1>

            <p className="text-gray-500 mt-1">
              Powered by AI Tutor Os
            </p>

          </div>

          <button
            onClick={() =>
              setMessages([
                {
                  role: "ai",
                  text: "👋 Hello Rohit! I am your AI Tutor.",
                },
              ])
            }
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
          >
            Clear Chat
          </button>

        </div>

      </div>

      {/* Chat */}

      <div className="flex-1 overflow-y-auto p-6">

        <div className="max-w-5xl mx-auto space-y-5">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[80%] rounded-2xl px-5 py-4 whitespace-pre-wrap shadow-lg ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-black"
                }`}
              >
                {msg.text}
              </div>

            </div>

          ))}

          {loading && (

            <div className="flex justify-start">

              <div className="bg-white rounded-2xl px-5 py-4 shadow-lg">
                🤖 AI is thinking...
              </div>

            </div>

          )}

          <div ref={messagesEndRef} />

        </div>

      </div>
            {/* Input */}

            <div className="bg-white border-t p-5">

<div className="max-w-5xl mx-auto flex gap-4">

<input
  type="text"
  value={question}
  placeholder="Ask anything..."
  disabled={loading}
  onChange={(e) => setQuestion(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !loading) {
      handleSend();
    }
  }}
  // Added bg-white and text-slate-900 to ensure high contrast/visibility
  className="flex-1 border border-slate-200 bg-white text-slate-900 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
/>
  <button
    onClick={handleSend}
    disabled={loading}
    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 rounded-xl font-semibold transition"
  >
    {loading ? "Thinking..." : "Send"}
  </button>

</div>

</div>

</main>
);
}