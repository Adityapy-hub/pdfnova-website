import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, MessageSquare, Globe, Cpu, AlertCircle, 
  Send, Loader2, Copy, Check, CornerDownLeft, FileText, Calendar, DollarSign, BrainCircuit
} from "lucide-react";
import { ChatMessage, SampleDoc } from "../types";

interface AiPanelProps {
  activeFile: SampleDoc | null;
  hasApiKey: boolean;
}

export default function AiPanel({ activeFile, hasApiKey }: AiPanelProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "chat" | "translate" | "ocr">("summary");
  
  // States: Summary
  const [summary, setSummary] = useState("");
  const [summaryTone, setSummaryTone] = useState("professional");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  // States: Chat
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isChatting, setIsChatting] = useState(false);
  const [chatError, setChatError] = useState("");

  // States: Translate
  const [translatedText, setTranslatedText] = useState("");
  const [targetLang, setTargetLang] = useState("Spanish");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translateError, setTranslateError] = useState("");

  // States: OCR Parsing
  const [ocrData, setOcrData] = useState<any>(null);
  const [isParsingOcr, setIsParsingOcr] = useState(false);
  const [ocrError, setOcrError] = useState("");

  // Copy states
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedTranslation, setCopiedTranslation] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll Chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Reset states when the uploaded file changes
  useEffect(() => {
    setSummary("");
    setMessages([
      {
        id: "welcome",
        role: "model",
        text: activeFile 
          ? `Hello! I've loaded "${activeFile.name}". Ask me any questions, or click "AI Summary" to extract insights!`
          : "Please upload a document or select one of our premium pre-loaded samples above to initialize AI features.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setTranslatedText("");
    setOcrData(null);
    
    // Auto-trigger OCR or Summary once a file loads to look amazing!
    if (activeFile) {
      handleGetSummary();
    }
  }, [activeFile]);

  // API Call: Summarize
  const handleGetSummary = async () => {
    if (!activeFile) return;
    setIsSummarizing(true);
    setSummaryError("");
    try {
      const response = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: activeFile.content,
          filename: activeFile.name,
          tone: summaryTone
        })
      });
      const data = await response.json();
      if (response.ok) {
        setSummary(data.result);
      } else {
        setSummaryError(data.error || "Failed to generate AI summary.");
      }
    } catch (err: any) {
      setSummaryError(err.message || "Failed to contact summarization server.");
    } finally {
      setIsSummarizing(false);
    }
  };

  // API Call: Chat Send
  const handleSendMessage = async (customMessage?: string) => {
    const query = customMessage || inputMessage;
    if (!query.trim() || !activeFile || isChatting) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customMessage) setInputMessage("");
    
    setIsChatting(true);
    setChatError("");

    try {
      // Build previous messages chat history for Express
      const history = messages
        .filter(m => m.id !== "welcome")
        .map(m => ({ role: m.role, text: m.text }));

      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history,
          filename: activeFile.name,
          documentText: activeFile.content
        })
      });

      const data = await response.json();
      if (response.ok) {
        const modelMsg: ChatMessage = {
          id: `model-${Date.now()}`,
          role: "model",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, modelMsg]);
      } else {
        setChatError(data.error || "Failed to fetch chat reply.");
      }
    } catch (err: any) {
      setChatError(err.message || "Failed to connect to AI server.");
    } finally {
      setIsChatting(false);
    }
  };

  // API Call: Translate
  const handleTranslate = async () => {
    if (!activeFile) return;
    setIsTranslating(true);
    setTranslateError("");
    try {
      const response = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: activeFile.content.substring(0, 15000), // safety bounds
          targetLanguage: targetLang,
          filename: activeFile.name
        })
      });
      const data = await response.json();
      if (response.ok) {
        setTranslatedText(data.translatedText);
      } else {
        setTranslateError(data.error || "Translation request failed.");
      }
    } catch (err: any) {
      setTranslateError(err.message || "Translation server error.");
    } finally {
      setIsTranslating(false);
    }
  };

  // API Call: Intelligent OCR Parsing
  const handleOcrParse = async () => {
    if (!activeFile) return;
    setIsParsingOcr(true);
    setOcrError("");
    try {
      const response = await fetch("/api/ai/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: activeFile.content,
          filename: activeFile.name
        })
      });
      const data = await response.json();
      if (response.ok) {
        setOcrData(data.structuredData);
      } else {
        setOcrError(data.error || "OCR Extraction failed.");
      }
    } catch (err: any) {
      setOcrError(err.message || "OCR Extraction server connection failed.");
    } finally {
      setIsParsingOcr(false);
    }
  };

  // Trigger OCR if tab clicked and data not loaded
  useEffect(() => {
    if (activeTab === "ocr" && !ocrData && activeFile) {
      handleOcrParse();
    }
  }, [activeTab]);

  const copyText = (text: string, stateSetter: (val: boolean) => void) => {
    navigator.clipboard.writeText(text);
    stateSetter(true);
    setTimeout(() => stateSetter(false), 2000);
  };

  // Prompt helper suggested queries depending on invoice vs lease etc
  const getPromptSuggestions = () => {
    if (!activeFile) return [];
    if (activeFile.name.includes("Invoice")) {
      return [
        "What is the grand total due and the tax rate?",
        "List all service line items and prices",
        "When is the due date?"
      ];
    } else if (activeFile.name.includes("Lease")) {
      return [
        "Who is the Landlord and Tenant?",
        "What is the monthly rent and security deposit?",
        "Where is co-work space located?"
      ];
    }
    return [
      "Summarize the key takeaways",
      "Are there any contact numbers or support emails?",
      "Identify security protocols described"
    ];
  };

  return (
    <div className="w-full rounded-2xl glass-panel divide-y divide-white/5 flex flex-col h-[520px] shadow-2xl relative overflow-hidden">
      
      {/* Tiny top glow gradient */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink" />

      {/* Tabs list */}
      <div className="flex bg-slate-950/40 p-1.5 gap-1 select-none">
        <button
          onClick={() => setActiveTab("summary")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-semibold rounded-lg transition-all ${activeTab === "summary" ? "bg-slate-900 border border-white/5 text-white shadow-md text-glow" : "text-slate-400 hover:text-white"}`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${activeTab === "summary" ? "text-neon-blue" : "text-slate-500"}`} />
          <span className="hidden sm:inline">AI Summary</span>
          <span className="inline sm:hidden">Summary</span>
        </button>

        <button
          onClick={() => setActiveTab("chat")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-semibold rounded-lg transition-all ${activeTab === "chat" ? "bg-slate-900 border border-white/5 text-white shadow-md text-glow-purple" : "text-slate-400 hover:text-white"}`}
        >
          <MessageSquare className={`w-3.5 h-3.5 ${activeTab === "chat" ? "text-neon-purple" : "text-slate-500"}`} />
          <span>Chat Bot</span>
        </button>

        <button
          onClick={() => setActiveTab("translate")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-semibold rounded-lg transition-all ${activeTab === "translate" ? "bg-slate-900 border border-white/5 text-white shadow-md" : "text-slate-400 hover:text-white"}`}
        >
          <Globe className={`w-3.5 h-3.5 ${activeTab === "translate" ? "text-emerald-400" : "text-slate-500"}`} />
          <span>Translate</span>
        </button>

        <button
          onClick={() => setActiveTab("ocr")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-semibold rounded-lg transition-all ${activeTab === "ocr" ? "bg-slate-900 border border-white/5 text-white shadow-md" : "text-slate-400 hover:text-white"}`}
        >
          <Cpu className={`w-3.5 h-3.5 ${activeTab === "ocr" ? "text-neon-pink" : "text-slate-500"}`} />
          <span>AI OCR</span>
        </button>
      </div>

      {/* Main Body viewports */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-950/20">
        
        {/* Guard for no file uploaded */}
        {!activeFile ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-slate-905/30 rounded-xl border border-dashed border-white/5">
            <BrainCircuit className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
            <p className="text-sm font-semibold text-slate-300">Awaiting Active Document Context</p>
            <p className="text-xs text-slate-500 mt-1 max-w-[280px]">
              Drag & drop a file, or click any of the premium sample documents to instantly activate AI features.
            </p>
          </div>
        ) : (
          <>
            {/* TAB 1: EXECUTIVE SUMMARY */}
            {activeTab === "summary" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/60 p-2.5 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400">Tone Profile:</span>
                    <select
                      value={summaryTone}
                      onChange={(e) => setSummaryTone(e.target.value)}
                      disabled={isSummarizing}
                      className="bg-slate-950 border border-white/10 rounded px-2 py-0.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-neon-blue font-medium"
                    >
                      <option value="professional">🎯 Executive Core</option>
                      <option value="detailed">📊 Forensic Detail</option>
                      <option value="casual">💡 Bullet Highlights</option>
                      <option value="academic">⚡ Key Action Items</option>
                    </select>
                  </div>
                  <button
                    onClick={handleGetSummary}
                    disabled={isSummarizing}
                    className="px-3 py-1 bg-gradient-to-r from-neon-blue to-neon-purple hover:opacity-90 rounded text-xs font-semibold text-white transition-opacity disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {isSummarizing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Composing...</span>
                      </>
                    ) : (
                      "Re-Analyze"
                    )}
                  </button>
                </div>

                {summaryError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{summaryError}</span>
                  </div>
                )}

                {isSummarizing ? (
                  <div className="space-y-3 py-4">
                    <div className="h-4 bg-white/5 rounded w-1/3 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-full animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-5/6 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-4/5 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-11/12 animate-pulse" />
                  </div>
                ) : summary ? (
                  <div className="relative group p-4 rounded-xl bg-slate-900/40 border border-white/5 text-sm leading-relaxed text-slate-300">
                    
                    {/* Copy button overlay */}
                    <button
                      onClick={() => copyText(summary, setCopiedSummary)}
                      className="absolute top-3 right-3 p-1.5 bg-slate-950/60 hover:bg-slate-950 text-slate-400 hover:text-white rounded-lg border border-white/10 transition-colors"
                      title="Copy Summary To Clipboard"
                    >
                      {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    {/* Simple parsed lines display */}
                    <div className="space-y-3.5 whitespace-pre-wrap font-sans text-xs">
                      {summary}
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-xs text-slate-500">
                    No summary generated yet. Click &quot;Re-Analyze&quot; to compile document insight.
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: CHAT BOT RELATIVE TO CONTEXT */}
            {activeTab === "chat" && (
              <div className="flex flex-col h-[390px] w-full">
                {/* Chat window */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
                  {messages.map((m) => (
                    <div 
                      key={m.id} 
                      className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl px-3 py-2.5 leading-relaxed break-words ${m.role === "user" ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white rounded-br-none" : "bg-slate-900/80 border border-white/5 text-slate-200 rounded-bl-none"}`}>
                        <div className="whitespace-pre-wrap">{m.text}</div>
                        <div className="text-[9px] text-slate-400/80 text-right mt-1">{m.timestamp}</div>
                      </div>
                    </div>
                  ))}
                  {isChatting && (
                    <div className="flex items-center space-x-2 text-slate-400 pl-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-neon-blue" />
                      <span className="italic scale-95">PDFNova thinking...</span>
                    </div>
                  )}
                  {chatError && (
                    <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-[11px] text-red-300 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>{chatError}</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggestions Pills (only displayed when history is lightweight) */}
                {messages.length <= 2 && (
                  <div className="py-2.5 flex flex-wrap gap-1.5">
                    {getPromptSuggestions().map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(s)}
                        disabled={isChatting}
                        className="text-[10px] text-slate-300 hover:text-white bg-slate-900 border border-white/5 hover:border-white/10 rounded-full px-2.5 py-1 text-left line-clamp-1 hover:bg-slate-850 cursor-pointer disabled:opacity-50 transition-all"
                      >
                        💡 {s}
                      </button>
                    ))}
                  </div>
                )}

                {/* Chat Input */}
                <div className="pt-2">
                  <div className="relative flex items-center rounded-xl bg-slate-900/90 border border-white/5 px-2 py-1.5 focus-within:border-neon-blue/40">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Ask PDFNova relative to document details..."
                      disabled={isChatting}
                      className="flex-1 bg-transparent border-none text-xs text-white placeholder-slate-500 outline-none px-2 focus:ring-0"
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      disabled={!inputMessage.trim() || isChatting}
                      className="p-1.5 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple hover:opacity-90 transition-opacity text-white disabled:opacity-40 disabled:hover:opacity-40"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: DOCUMENT TRANSLATOR */}
            {activeTab === "translate" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/60 p-2.5 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400">Target Language:</span>
                    <select
                      value={targetLang}
                      onChange={(e) => setTargetLang(e.target.value)}
                      disabled={isTranslating}
                      className="bg-slate-950 border border-white/10 rounded px-2.5 py-0.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-neon-blue font-medium"
                    >
                      <option value="Spanish">🇪🇸 Spanish (Español)</option>
                      <option value="French">🇫🇷 French (Français)</option>
                      <option value="Japanese">🇯🇵 Japanese (日本語)</option>
                      <option value="German">🇩🇪 German (Deutsch)</option>
                      <option value="Simplified Chinese">🇨🇳 Simplified Chinese (简体中文)</option>
                    </select>
                  </div>
                  <button
                    onClick={handleTranslate}
                    disabled={isTranslating}
                    className="px-4 py-1 bg-gradient-to-r from-teal-500 to-emerald-600 hover:opacity-90 rounded text-xs font-semibold text-white transition-opacity disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {isTranslating ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Translating...</span>
                      </>
                    ) : (
                      "Translate Document"
                    )}
                  </button>
                </div>

                {translateError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-200">
                    {translateError}
                  </div>
                )}

                {isTranslating ? (
                  <div className="space-y-3 py-4">
                    <div className="h-3 bg-white/5 rounded w-full animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-5/6 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-4/5 animate-pulse" />
                  </div>
                ) : translatedText ? (
                  <div className="relative p-4 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 leading-relaxed font-sans min-h-[140px] whitespace-pre-wrap">
                    <button
                      onClick={() => copyText(translatedText, setCopiedTranslation)}
                      className="absolute top-3 right-3 p-1.5 bg-slate-950/60 hover:bg-slate-950 text-slate-400 hover:text-white rounded-lg border border-white/10 transition-colors"
                      title="Copy Translation"
                    >
                      {copiedTranslation ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    {translatedText}
                  </div>
                ) : (
                  <div className="py-12 bg-slate-900/10 rounded-xl border border-dashed border-white/5 text-center text-xs text-slate-500">
                    Awaiting translation parameters. Choose language and click &quot;Translate&quot;.
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: AI INTELLIGENT OCR PARSER */}
            {activeTab === "ocr" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 text-neon-pink" />
                    <span>Structured Metadata Output</span>
                  </span>
                  
                  <button
                    onClick={handleOcrParse}
                    disabled={isParsingOcr}
                    className="px-2.5 py-1 bg-slate-900 border border-white/10 hover:border-white/20 rounded text-[11px] font-semibold text-slate-300 transition-colors flex items-center gap-1.5"
                  >
                    {isParsingOcr ? (
                      <Loader2 className="w-3 h-3 animate-spin text-neon-pink" />
                    ) : (
                      "Refresh Parsing"
                    )}
                  </button>
                </div>

                {ocrError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-200">
                    {ocrError}
                  </div>
                )}

                {isParsingOcr ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="h-16 bg-white/5 rounded-xl animate-pulse" />
                    <div className="h-16 bg-white/5 rounded-xl animate-pulse" />
                    <div className="h-16 bg-white/5 rounded-xl animate-pulse" />
                    <div className="h-16 bg-white/5 rounded-xl animate-pulse" />
                  </div>
                ) : ocrData ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    
                    {/* Title */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Document Title</span>
                      <span className="text-white font-semibold truncate mt-1 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-neon-blue shrink-0" />
                        {ocrData.documentTitle || "Unknown"}
                      </span>
                    </div>

                    {/* Type */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Document Type</span>
                      <span className="text-white font-semibold truncate mt-1">
                        🏷️ {ocrData.documentType || "Standard File"}
                      </span>
                    </div>

                    {/* Author */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Issuer / Author</span>
                      <span className="text-white font-semibold truncate mt-1">
                        👤 {ocrData.authorOrIssuer || "N/A"}
                      </span>
                    </div>

                    {/* Financial Total */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Financial Totals</span>
                      <span className="text-emerald-400 font-bold truncate mt-1 flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                        {ocrData.financialTotal || "N/A"}
                      </span>
                    </div>

                    {/* Dates */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1.5 block">Discovered Dates</span>
                      <div className="flex flex-wrap gap-1.5">
                        {ocrData.dates && ocrData.dates.length > 0 ? (
                          ocrData.dates.map((d: string, i: number) => (
                            <span key={i} className="bg-slate-950 border border-white/5 py-0.5 px-2 rounded text-[10px] text-slate-300 flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-neon-purple" />
                              {d}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-500 italic text-[10px]">No dates extracted</span>
                        )}
                      </div>
                    </div>

                    {/* Key Concepts */}
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1.5 block">Prominent Concepts</span>
                      <div className="flex flex-wrap gap-1.5">
                        {ocrData.keyConcepts && ocrData.keyConcepts.map((k: string, i: number) => (
                          <span key={i} className="bg-slate-950/80 border border-white/5 py-0.5 px-2 rounded text-[10px] text-neon-blue font-mono">
                            # {k}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Summary Snippet */}
                    <div className="bg-slate-900/30 p-2.5 rounded-xl border border-dashed border-white/5 col-span-1 sm:col-span-2 text-slate-400 italic">
                      💡 &ldquo;{ocrData.summarySnippet || "Analysis completed cleanly."}&rdquo;
                    </div>

                  </div>
                ) : (
                  <div className="py-12 bg-slate-900/5 rounded-xl border border-dashed border-white/5 text-center text-xs text-slate-500">
                    Awaiting structured OCR parsing logic triggers.
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Tiny active branding footer */}
      <div className="bg-slate-950 py-2.5 px-4 flex items-center justify-between text-[10px] text-slate-500 font-mono select-none">
        <span>SECURITY: Ephemeral Scratch Buffer</span>
        <span className="text-neon-blue">PDFNova AI Model: gemini-3.5-flash</span>
      </div>
    </div>
  );
}
