import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Loader2, Bot, User, Minimize2 } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}

interface LiveChatProps {
  userEmail?: string;
  userName?: string;
}

export function LiveChat({ userEmail, userName }: LiveChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [unreadCount, setUnreadCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate or retrieve session ID
    let storedSessionId = localStorage.getItem("livechat-session-id");
    if (!storedSessionId) {
      storedSessionId = `chat-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      localStorage.setItem("livechat-session-id", storedSessionId);
    }
    setSessionId(storedSessionId);

    // Load chat history
    loadChatHistory(storedSessionId);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Reset unread count when chat is opened
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadChatHistory = async (chatSessionId: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/chat/history/${chatSessionId}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.messages && data.messages.length > 0) {
          setMessages(data.messages);
        } else {
          // Show welcome message if no history
          setMessages([
            {
              id: "welcome",
              role: "assistant",
              content: `Hei${userName ? " " + userName : ""}! 👋 Jeg er Håndtverkeren AI-assistent. Jeg kan hjelpe deg med:

• Hvordan appen/plattformen fungerer
• Spørsmål om å legge ut jobber
• Informasjon om testpilot-programmet (leverandører)
• Priser og abonnementer
• Personvern og GDPR
• Tilbudssystem og betaling
• Materialdatabase (705+ produkter)
• AI-funksjoner
• Kontaktinformasjon

Bare spør meg hva som helst! For eksempel:
"Hvordan fungerer denne appen?"
"Hvordan legger jeg ut en jobb?"
"Hvilke fagområder finnes?"

Hva kan jeg hjelpe deg med? 😊`,
              timestamp: new Date().toISOString(),
            },
          ]);
        }
      }
    } catch (error) {
      console.error("Error loading chat history:", error);
      // Show welcome message on error
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: `Hei! 👋 Jeg er Håndtverkeren AI-assistent. Hvordan kan jeg hjelpe deg?`,
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-user-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      role: "user",
      content: inputValue,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/chat/message`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            sessionId,
            message: inputValue,
            userEmail,
            userName,
            messages: messages.map(m => ({ role: m.role, content: m.content })),
          }),
        }
      );

      const data = await response.json();

      if (data.success && data.reply) {
        const assistantMessage: Message = {
          id: `msg-ai-${Date.now()}-${Math.random().toString(36).substring(7)}`,
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);

        // If chat is minimized, increment unread count
        if (isMinimized || !isOpen) {
          setUnreadCount((prev) => prev + 1);
        }
      } else {
        throw new Error(data.error || "Kunne ikke sende melding");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        id: `msg-error-${Date.now()}-${Math.random().toString(36).substring(7)}`,
        role: "system",
        content: "Beklager, det oppstod en feil. Vennligst prøv igjen eller send e-post til kundeservice@handtverkeren.no",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#17384E] to-[#E07B3E] text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 flex items-center justify-center z-50"
      >
        <MessageCircle className="w-7 h-7" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>
    );
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-gradient-to-br from-[#17384E] to-[#E07B3E] text-white px-4 py-3 rounded-t-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold">Kundeservice Chat</span>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#17384E] to-[#E07B3E] text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Håndtverkeren Chat</h3>
            <p className="text-xs text-white/80">AI-assistent • Alltid tilgjengelig</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(true)}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <Minimize2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === "user"
                  ? "bg-[#E07B3E]"
                  : message.role === "system"
                  ? "bg-yellow-500"
                  : "bg-[#17384E]"
              }`}
            >
              {message.role === "user" ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                message.role === "user"
                  ? "bg-[#E07B3E] text-white"
                  : message.role === "system"
                  ? "bg-yellow-100 text-yellow-900 border border-yellow-300"
                  : "bg-white text-gray-900 border border-gray-200"
              }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">
                {message.content}
              </p>
              <p
                className={`text-xs mt-1 ${
                  message.role === "user"
                    ? "text-white/70"
                    : "text-gray-500"
                }`}
              >
                {new Date(message.timestamp).toLocaleTimeString("nb-NO", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-[#17384E]">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-white rounded-2xl px-4 py-3 border border-gray-200">
              <Loader2 className="w-5 h-5 text-[#17384E] animate-spin" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Skriv en melding..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#17384E] disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="px-4 py-3 bg-[#E07B3E] text-white rounded-xl hover:bg-[#d16f35] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Trykk Enter for å sende • AI kan gjøre feil
        </p>
      </div>
    </div>
  );
}