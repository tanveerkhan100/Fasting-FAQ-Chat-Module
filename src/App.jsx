import React, { useState } from "react";
import "./App.css"; // optional, depending on your project structure

export default function FastingFaqChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const faqResponses = {
    "what is intermittent fasting": 
      "Intermittent fasting (IF) is an eating pattern where you cycle between periods of eating and fasting. It doesn’t define what to eat, but when to eat.",
    
    "best fasting window": 
      "Common fasting windows include 16:8, 14:10, and 18:6. The 'best' window is the one you can maintain consistently without harming energy or mood.",
    
    "is fasting good for weight loss":
      "Fasting can support weight loss by reducing eating windows, improving insulin sensitivity, and controlling hunger—BUT consistency matters more than the fasting method.",
    
    "can i drink coffee during fasting":
      "Yes. Black coffee, green tea, herbal tea, and water are fasting-friendly. Avoid sugar, milk, and cream if you want to remain in a fasted state.",
    
    "what breaks a fast": 
      "Calories break a fast. Water, black coffee, plain tea, and electrolytes without sugar typically do NOT break a fast.",
    
    "can fasting slow metabolism":
      "Short-term fasting does not slow metabolism. Very long fasts (3+ days) or chronically undereating may reduce metabolic rate.",
    
    "how to reduce hunger during fasting":
      "Stay hydrated, drink black coffee or tea, increase protein in meals, include fiber, and avoid sugary foods that spike hunger later.",
    
    "is fasting safe":
      "Fasting is generally safe for healthy adults. Avoid if pregnant, underweight, diabetic on medication, or with a history of eating disorders—consult a professional.",
    
    "benefits of fasting":
      "Common benefits include fat loss, improved insulin sensitivity, better energy regulation, reduced inflammation, and appetite control."
  };

  const getBotResponse = (userText) => {
    const normalized = userText.toLowerCase().trim();

    // Try direct match first
    for (let key in faqResponses) {
      if (normalized.includes(key)) {
        return faqResponses[key];
      }
    }

    // Default fallback response
    return (
      "I'm not sure about that one, but here are popular topics you can ask:\n" +
      "• Best fasting windows\n" +
      "• What breaks a fast\n" +
      "• Coffee during fasting\n" +
      "• Hunger control\n" +
      "• Weight loss & fasting"
    );
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const botMessage = { sender: "bot", text: getBotResponse(input) };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-xl mt-6">
      <h2 className="text-xl font-semibold text-center mb-3">
        Fasting FAQ Chat Module
      </h2>
      <p className="text-gray-500 text-xs text-center mb-4">
        Ask anything about intermittent fasting.
      </p>

      <div className="h-72 overflow-y-auto border border-gray-200 rounded-lg p-3 bg-gray-50 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg text-sm max-w-[80%] ${
              msg.sender === "user"
                ? "bg-blue-100 ml-auto"
                : "bg-gray-200 mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-10">
            Start the conversation…
          </p>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ask a fasting question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
