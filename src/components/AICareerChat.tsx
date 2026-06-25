import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, AlertCircle, RefreshCw, Bot, User, ArrowRight } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export default function AICareerChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I am Molli Aravind Sai's Personal AI Representative, powered by Google Gemini 3.5. I am fully versed in Aravind's engineering credentials, academic research, and hands-on experience at Taikisha and Metalkraft.\n\nAsk me anything about his qualifications, technical skills, or why he is a perfect fit for your engineering team!",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    { label: "Transition to Taikisha Railways?", prompt: "Why did Aravind transition from Metalkraft to Taikisha Engineering Pvt Ltd?" },
    { label: "Heat Exchanger Project?", prompt: "Explain Aravind's research project regarding low-frequency vibration in heat exchangers." },
    { label: "Core Mechanical Skills?", prompt: "What CAD design and engineering analysis tools is Aravind expert in?" },
    { label: "Schedule Interview?", prompt: "How can I contact Aravind to schedule a professional interview?" }
  ];

  // Auto-scroll to bottom of chats
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      // Reformat message history for server context
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: chatHistory
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI Representative.");
      }

      const data = await response.json();
      
      const modelMsg: Message = {
        role: "model",
        text: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);

    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch response. Please verify the server-side Gemini configuration or retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleClear = () => {
    setMessages([
      {
        role: "model",
        text: "Hello! I am Molli Aravind Sai's Personal AI Representative, powered by Google Gemini 3.5. I am fully versed in Aravind's engineering credentials, academic research, and hands-on experience at Taikisha and Metalkraft.\n\nAsk me anything about his qualifications, technical skills, or why he is a perfect fit for your engineering team!",
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  return (
    <div className="w-full flex flex-col h-[600px] bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs">
      
      {/* Chat Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
            <Bot className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-sm leading-none flex items-center gap-1.5">
              <span>Aravind's AI Representative</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </h3>
            <p className="font-mono text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Gemini 3.5 Cognitive Agent</p>
          </div>
        </div>
        
        <button 
          onClick={handleClear}
          className="p-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
          title="Clear Conversation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Messages Canvas */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 space-y-4">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {/* Avatar bubble */}
            <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-xs border ${
              msg.role === "user" 
                ? "bg-slate-200 border-slate-300 text-slate-800" 
                : "bg-slate-950 border-slate-950 text-amber-500"
            }`}>
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Message bubble */}
            <div className="space-y-1">
              <div 
                className={`rounded-2xl p-4 text-xs font-sans leading-relaxed whitespace-pre-wrap shadow-xs border ${
                  msg.role === "user" 
                    ? "bg-slate-900 text-white border-slate-950 rounded-tr-none" 
                    : "bg-white text-slate-800 border-gray-200 rounded-tl-none"
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] font-mono text-gray-400 block text-right px-1">
                {formatTime(msg.timestamp)}
              </span>
            </div>
          </div>
        ))}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex gap-3 max-w-[80%] mr-auto items-center">
            <div className="w-8 h-8 rounded-full bg-slate-950 text-amber-500 border border-slate-950 flex items-center justify-center shadow-xs animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none p-4 text-xs text-gray-500 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-slate-800 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-800 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-800 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Analyzing Credentials...</span>
            </div>
          </div>
        )}

        {/* Error notification */}
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-start gap-2 max-w-md mx-auto">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Connection Error</p>
              <p className="text-rose-600/80 mt-0.5">{error}</p>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested quick clicks (Visible when not actively loading) */}
      {!loading && messages.length <= 2 && (
        <div className="px-4 py-3 bg-white border-t border-gray-100">
          <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">Suggested Starter Questions</span>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(item.prompt)}
                className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-gray-200 hover:border-gray-300 rounded-full text-xs font-sans font-medium text-left transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Footer Input */}
      <div className="p-4 bg-white border-t border-gray-200 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about Aravind's background, projects, or why he resigned from Metalkraft..."
          className="flex-1 bg-slate-50 border border-gray-200 focus:border-slate-400 focus:bg-white rounded-lg p-2.5 text-xs font-sans resize-none h-11 focus:outline-hidden leading-relaxed"
          disabled={loading}
        />
        <button
          onClick={() => handleSend(input)}
          disabled={loading || !input.trim()}
          className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-950 px-4 rounded-lg flex items-center justify-center transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
