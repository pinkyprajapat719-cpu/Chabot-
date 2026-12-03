
"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!question.trim() || loading) return;

    let userQuestion = question;

    setMessages((prev) => [
      ...prev,
      { role: "user", message: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", message: data.content },
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", message: error.message },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#212121] text-white flex justify-center">

      <div className="w-full max-w-5xl flex flex-col h-screen">

        {/* Header */}
        <header className="p-5 border-b border-gray-700 flex justify-between items-center">
          <h1 className="text-xl font-bold">Chatbot</h1>

          <button
            onClick={() => setMessages([])}
            className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600"
          >
            New Chat
          </button>
        </header>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-5">

          {messages.length === 0 && (
            <div className="h-full flex flex-col justify-center items-center text-center">
              <div className="text-5xl mb-4"></div>

              <h2 className="text-3xl font-semibold mb-3">
                How can I help you today?
              </h2>

              <p className="text-gray-400">
                Ask me anything.
              </p>
            </div>
          )}

          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex mb-6 ${
                item.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl whitespace-pre-wrap break-words ${
                  item.role === "user"
                    ? "bg-blue-600"
                    : "bg-[#303030]"
                }`}
              >
                <p className="text-xs text-gray-300 mb-2">
                  {item.role === "user" ? "You" : "AI Assistant"}
                </p>

                {item.message}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start mb-6">
              <div className="bg-[#303030] p-4 rounded-xl text-gray-300">
                AI is thinking...
              </div>
            </div>
          )}

        </div>

        {/* Input */}
        <form onSubmit={sendMessage} className="p-5">

          <div className="flex items-center gap-3 bg-[#303030] border border-gray-600 rounded-2xl p-3">

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form.requestSubmit();
                }
              }}
              placeholder="Message..."
              rows={1}
              className="flex-1 bg-transparent outline-none resize-none p-2 text-white"
            />

            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="bg-white text-black px-5 py-3 rounded-xl font-semibold disabled:opacity-40"
            >
              {loading ? "..." : "Send"}
            </button>

          </div>

          <p className="text-center text-xs text-gray-500 mt-3">
            AI can make mistakes. Check important information.
          </p>

        </form>

      </div>
    </div>
  );
}
