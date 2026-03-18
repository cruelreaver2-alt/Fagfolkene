import React, { useState, useEffect } from "react";
import { MessageCircle, Clock, AlertCircle, CheckCircle, Send, User, Bot, RefreshCw } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  isHuman?: boolean;
}

interface ChatSession {
  id: string;
  userEmail: string;
  userName: string;
  messages: ChatMessage[];
  createdAt: string;
  lastActivity: string;
  status: "active" | "resolved" | "escalated";
}

export default function AdminChatPanel() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ChatSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState<"all" | "active" | "escalated">("all");
  const [adminName, setAdminName] = useState("");

  useEffect(() => {
    loadSessions();
    const interval = setInterval(loadSessions, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, [filter]);

  useEffect(() => {
    // Get admin name from session
    const sessionStr = localStorage.getItem("session");
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      setAdminName(session.user?.user_metadata?.name || "Admin");
    }
  }, []);

  const loadSessions = async () => {
    try {
      const endpoint = filter === "escalated" 
        ? "/admin/chat/escalated" 
        : "/admin/chat/sessions";

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba${endpoint}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      const data = await response.json();
      if (data.success) {
        let filteredSessions = data.sessions;
        if (filter === "active") {
          filteredSessions = filteredSessions.filter((s: ChatSession) => s.status === "active");
        }
        setSessions(filteredSessions);
      }
    } catch (error) {
      console.error("Error loading sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReply = async () => {
    if (!selectedSession || !replyText.trim()) return;

    setSending(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/admin/chat/respond`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            sessionId: selectedSession.id,
            message: replyText,
            adminName,
          }),
        }
      );

      const data = await response.json();
      if (data.success) {
        setReplyText("");
        alert("✅ Svar sendt til bruker!");
        loadSessions();
        
        // Update selected session
        const updatedSession = sessions.find(s => s.id === selectedSession.id);
        if (updatedSession) {
          setSelectedSession(updatedSession);
        }
      } else {
        alert("❌ Kunne ikke sende svar: " + data.error);
      }
    } catch (error) {
      console.error("Error sending reply:", error);
      alert("❌ En feil oppstod");
    } finally {
      setSending(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Aktiv</span>;
      case "escalated":
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full flex items-center gap-1"><AlertCircle className="w-3 h-3" />Eskalert</span>;
      case "resolved":
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3" />Løst</span>;
      default:
        return null;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Nå";
    if (diffMins < 60) return `${diffMins}m siden`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}t siden`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d siden`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-[#17384E] animate-spin mx-auto mb-2" />
          <p className="text-gray-600">Laster chat-økter...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#17384E] to-[#E07B3E] text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Kundeservice Chat</h1>
                <p className="text-white/80 text-sm">Administrer live chat-økter</p>
              </div>
            </div>
            <button
              onClick={loadSessions}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Oppdater
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Session List */}
          <div className="md:col-span-1 space-y-4">
            {/* Filter */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Filter</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#17384E]"
              >
                <option value="all">Alle ({sessions.length})</option>
                <option value="active">Aktive ({sessions.filter(s => s.status === "active").length})</option>
                <option value="escalated">Eskalerte ({sessions.filter(s => s.status === "escalated").length})</option>
              </select>
            </div>

            {/* Sessions */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900">Chat-økter</h2>
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                {sessions.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <MessageCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p>Ingen chat-økter</p>
                  </div>
                ) : (
                  sessions.map((session) => (
                    <button
                      key={session.id}
                      onClick={() => setSelectedSession(session)}
                      className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                        selectedSession?.id === session.id ? "bg-blue-50 border-l-4 border-l-[#17384E]" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 text-sm">{session.userName}</p>
                          <p className="text-xs text-gray-600">{session.userEmail}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {getStatusBadge(session.status)}
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getTimeAgo(session.lastActivity)}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 truncate">
                        {session.messages[session.messages.length - 1]?.content || "Ingen meldinger"}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {session.messages.length} meldinger
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Chat View */}
          <div className="md:col-span-2">
            {selectedSession ? (
              <div className="bg-white rounded-lg shadow-sm h-[700px] flex flex-col">
                {/* Session Header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedSession.userName}</h3>
                      <p className="text-sm text-gray-600">{selectedSession.userEmail}</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(selectedSession.status)}
                      <p className="text-xs text-gray-500 mt-1">
                        Opprettet: {new Date(selectedSession.createdAt).toLocaleString("nb-NO")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {selectedSession.messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${
                        message.role === "user" ? "flex-row" : "flex-row-reverse"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.role === "user"
                            ? "bg-[#E07B3E]"
                            : message.isHuman
                            ? "bg-green-600"
                            : "bg-[#17384E]"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User className="w-5 h-5 text-white" />
                        ) : message.isHuman ? (
                          <User className="w-5 h-5 text-white" />
                        ) : (
                          <Bot className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          message.role === "user"
                            ? "bg-white border border-gray-200 text-gray-900"
                            : message.isHuman
                            ? "bg-green-50 border-2 border-green-500 text-green-900"
                            : "bg-blue-50 border border-blue-200 text-blue-900"
                        }`}
                      >
                        {message.isHuman && (
                          <p className="text-xs font-semibold text-green-700 mb-1">
                            👤 Kundeservice
                          </p>
                        )}
                        {!message.isHuman && message.role === "assistant" && (
                          <p className="text-xs font-semibold text-blue-700 mb-1">
                            🤖 AI-assistent
                          </p>
                        )}
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">
                          {message.content}
                        </p>
                        <p className="text-xs mt-1 text-gray-500">
                          {new Date(message.timestamp).toLocaleTimeString("nb-NO", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="mb-3">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Send som:</strong> {adminName} (Kundeservice)
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Skriv ditt svar til brukeren..."
                      rows={3}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#17384E] resize-none"
                    />
                    <button
                      onClick={handleSendReply}
                      disabled={!replyText.trim() || sending}
                      className="px-6 bg-[#E07B3E] text-white rounded-lg hover:bg-[#d16f35] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {sending ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    💡 Tips: Svaret ditt vil merkes som fra kundeservice og sette statusen til "Løst"
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm h-[700px] flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-semibold mb-2">Velg en chat-økt</p>
                  <p className="text-sm">Velg en økt fra listen for å se meldinger og svare</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
