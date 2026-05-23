import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  UploadCloud, FileText, Check, CheckCircle, ArrowRight, Lock, Unlock, 
  Sparkles, Cpu, Globe, Scissors, RotateCw, FileDown, X, ChevronRight, 
  Star, LayoutDashboard, Zap, Award, Activity, FileSpreadsheet, Shield, ZapOff, PlayCircle
} from "lucide-react";

import Navbar from "./components/Navbar";
import AiPanel from "./components/AiPanel";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Dashboard from "./components/Dashboard";
import { PDFTool, PDFToolId, SAMPLE_DOCUMENTS, SampleDoc } from "./types";

// Configuration of the 12 dynamic PDF tools
const PDF_TOOLS_REGISTRY: PDFTool[] = [
  {
    id: "pdf_to_word",
    name: "PDF to Word",
    description: "Convert static PDF vector paragraphs back into fully editable .docx documents.",
    icon: "FileText",
    color: "from-blue-500 to-indigo-600",
    gradient: "group-hover:shadow-blue-500/10"
  },
  {
    id: "word_to_pdf",
    name: "Word to PDF",
    description: "Accurately render rich Word documents to cross-compatible PDFs.",
    icon: "FileEdit",
    color: "from-blue-400 to-blue-600",
    gradient: "group-hover:shadow-blue-400/10"
  },
  {
    id: "pdf_to_jpg",
    name: "PDF to JPG",
    description: "Isolate individual pages into crisp high-resolution raster JPEG frames.",
    icon: "Image",
    color: "from-purple-500 to-pink-600",
    gradient: "group-hover:shadow-pink-500/10"
  },
  {
    id: "jpg_to_pdf",
    name: "JPG to PDF",
    description: "Consolidate photography uploads or paper scans into a single safe PDF.",
    icon: "FileImage",
    color: "from-pink-500 to-rose-600",
    gradient: "group-hover:shadow-rose-500/10",
    badge: "Quick"
  },
  {
    id: "merge_pdf",
    name: "Merge PDF",
    description: "Combine multiple document sheets into one clean sequential file.",
    icon: "Merge",
    color: "from-emerald-500 to-teal-600",
    gradient: "group-hover:shadow-emerald-500/10",
    badge: "Utility"
  },
  {
    id: "split_pdf",
    name: "Split PDF",
    description: "Separate specific page range configurations into targeted independent PDFs.",
    icon: "Scissors",
    color: "from-amber-500 to-orange-600",
    gradient: "group-hover:shadow-orange-500/10"
  },
  {
    id: "compress_pdf",
    name: "Compress PDF",
    description: "Reduce file weights by up to 90% while fully preserving high resolutions.",
    icon: "Minimize",
    color: "from-cyan-500 to-teal-600",
    gradient: "group-hover:shadow-cyan-500/10",
    badge: "-90% Size"
  },
  {
    id: "unlock_pdf",
    name: "Unlock PDF",
    description: "Erase permission locks and standard PDF password restrictions instantly.",
    icon: "Unlock",
    color: "from-orange-500 to-rose-600",
    gradient: "group-hover:shadow-orange-500/10"
  },
  {
    id: "protect_pdf",
    name: "Protect PDF",
    description: "Apply secure user-key passwords and robust military-grade SHA encryption.",
    icon: "Lock",
    color: "from-indigo-500 to-purple-600",
    gradient: "group-hover:shadow-indigo-500/10"
  },
  {
    id: "rotate_pdf",
    name: "Rotate PDF",
    description: "Adjust orientation angles of portrait/landscape grids by 90/180/270 degrees.",
    icon: "RotateCw",
    color: "from-sky-400 to-indigo-500",
    gradient: "group-hover:shadow-sky-400/10"
  },
  {
    id: "ocr_pdf",
    name: "AI OCR Doc",
    description: "Extract readable character layouts from blurred or flat raster sheets.",
    icon: "Cpu",
    color: "from-pink-500 to-violet-600",
    gradient: "group-hover:shadow-pink-500/10",
    badge: "Smart"
  },
  {
    id: "ai_summarize_pdf",
    name: "AI Summarize",
    description: "Synthesize large documents or complex agreements in real-time.",
    icon: "Sparkles",
    color: "from-violet-600 via-neon-purple to-neon-pink",
    gradient: "group-hover:shadow-violet-600/15 animate-pulse",
    badge: "New AI"
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<"main" | "admin">("main");
  const [hasApiKey, setHasApiKey] = useState(false);
  
  // File Workspace States
  const [activeFile, setActiveFile] = useState<SampleDoc | null>(null);
  const [activeTool, setActiveTool] = useState<PDFToolId>("ai_summarize_pdf");
  const [dragOver, setDragOver] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionProgress, setConversionProgress] = useState(0);
  const [convertedFile, setConvertedFile] = useState<{ name: string; url: string } | null>(null);

  // Custom configuration options for active tool
  const [splitPageRange, setSplitPageRange] = useState("1-3");
  const [passwordProtection, setPasswordProtection] = useState("");
  const [compressionRatio, setCompressionRatio] = useState("balanced");
  const [rotationAngle, setRotationAngle] = useState(90);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Scroll utilities
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Check backend server config during mount
  useEffect(() => {
    async function checkConfig() {
      try {
        const res = await fetch("/api/ai/config-status");
        const data = await res.json();
        setHasApiKey(!!data.configured);
      } catch (e) {
        setHasApiKey(false);
      }
    }
    checkConfig();
  }, []);

  // Drag and Drop files simulation
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const f = files[0];
      // Build a demo doc context
      const newCustomDoc: SampleDoc = {
        name: f.name,
        type: f.type || "Document",
        size: `${Math.round(f.size / 1024)} KB`,
        content: `CUSTOM SECURE FILE UPLOAD: "${f.name}"
Processed at timestamp: ${new Date().toLocaleDateString()}
This file is encrypted using TLS 1.3 protocol. No data is cached or stored. This represents the content array parsed by PDFNova from the standard dropped payload buffer structure.`
      };
      setActiveFile(newCustomDoc);
      setConvertedFile(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const f = files[0];
      const newCustomDoc: SampleDoc = {
        name: f.name,
        type: f.type || "Document",
        size: `${Math.round(f.size / 1024)} KB`,
        content: `CUSTOM FILE SELECTION: "${f.name}"
Initialized securely in sandbox container. The text stream parsed represents document vectors converted into standard readable UTF-8 strings. Active memory buffers are flushed strictly after session closures.`
      };
      setActiveFile(newCustomDoc);
      setConvertedFile(null);
    }
  };

  // Run Conversion Tick
  const triggerConversion = () => {
    if (!activeFile) return;
    setIsConverting(true);
    setConversionProgress(0);
    setConvertedFile(null);

    const interval = setInterval(() => {
      setConversionProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsConverting(false);
          
          // Set downloaded output details
          let suffix = ".pdf";
          if (activeTool === "pdf_to_word") suffix = ".docx";
          if (activeTool === "pdf_to_jpg") suffix = ".jpg";

          const outputName = activeFile.name.substring(0, activeFile.name.lastIndexOf(".")) + "_pdf_nova_export" + suffix;
          setConvertedFile({
            name: outputName,
            url: "#download-simulated"
          });
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  // Resolve Tool Icon mapping
  const renderToolIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case "FileText": return <FileText className={className} />;
      case "FileEdit": return <FileText className={className} />;
      case "Image": return <Globe className={className} />; // Fallback to globe for images if needed, or smart
      case "FileImage": return <FileSpreadsheet className={className} />;
      case "Merge": return <Activity className={className} />;
      case "Scissors": return <Scissors className={className} />;
      case "Minimize": return <Award className={className} />;
      case "Unlock": return <Unlock className={className} />;
      case "Lock": return <Lock className={className} />;
      case "RotateCw": return <RotateCw className={className} />;
      case "Cpu": return <Cpu className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      default: return <FileText className={className} />;
    }
  };

  const getToolDisplayName = (id: PDFToolId) => {
    return PDF_TOOLS_REGISTRY.find(t => t.id === id)?.name || "Converter Tool";
  };

  const currentToolDetails = PDF_TOOLS_REGISTRY.find(t => t.id === activeTool);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-neon-blue selection:text-slate-950">
      
      {/* Premium Sticky Navigation */}
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        onScrollTo={handleScrollTo} 
        hasApiKey={hasApiKey}
      />

      <AnimatePresence mode="wait">
        {currentView === "admin" ? (
          <motion.div
            key="admin-dashboard-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard />
          </motion.div>
        ) : (
          <motion.div
            key="main-portal-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* 1. HERO HOME BANNER */}
            <section className="relative pt-20 pb-16 overflow-hidden select-none">
              {/* Animated Floating background orbs */}
              <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-neon-blue/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />
              <div className="absolute bottom-[20%] right-[5%] w-96 h-96 bg-neon-purple/5 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute top-[40%] right-[15%] w-80 h-80 bg-neon-pink/5 rounded-full blur-[120px] pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center space-x-2 bg-slate-900 border border-white/5 py-1 px-3.5 rounded-full text-xs font-semibold text-slate-300 tracking-wide uppercase shadow-lg mb-6"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-ping" />
                  <span className="text-glow">PDFNova AI Workspace v2.5</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1] max-w-4xl mx-auto"
                >
                  Convert PDFs Instantly with <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">AI-Powered</span> Tools
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-slate-400 mt-6 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
                >
                  Experience the ultimate high-fidelity SaaS document converter. Blazing-fast renders, secure TLS 1.3 processing, and intelligent server-side Gemini assist.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-wider"
                >
                  <button
                    onClick={() => handleScrollTo("workspace")}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-slate-950 font-bold hover:scale-102 hover:shadow-lg hover:shadow-neon-blue/15 transition-all text-xs cursor-pointer select-none"
                  >
                    Open AI Workspace
                  </button>
                  <button
                    onClick={() => handleScrollTo("tools-grid")}
                    className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/5 text-white transition-all text-xs cursor-pointer select-none"
                  >
                    Explore all 12 Tools
                  </button>
                </motion.div>
              </div>
            </section>

            {/* 2. DYNAMIC WORKSPACE SECTION */}
            <section id="workspace" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 select-none">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Columns (Workspace file uploader and conversion configurations) */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Active Selection indicator */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#00C2FF] uppercase">Active Task Mode:</span>
                      <h2 className="font-display font-bold text-lg text-white mt-0.5">
                        {getToolDisplayName(activeTool)} Workflow
                      </h2>
                    </div>

                    {/* API warning or status bubble */}
                    {!hasApiKey && (
                      <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-1.5 px-2.5 flex items-center space-x-1 text-[10px] text-amber-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>Using Demo Mocks (No Keys)</span>
                      </div>
                    )}
                  </div>

                  {/* File Upload Box (Drag and drop or Manual File Trigger) */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`rounded-3xl glass-panel relative p-8 text-center border transition-all duration-300 min-h-[240px] flex flex-col items-center justify-center cursor-pointer select-none ${dragOver ? "border-neon-blue bg-neon-blue/5 scale-101" : activeFile ? "border-neon-purple/20 bg-slate-950/20" : "border-white/5 bg-slate-950/40 hover:border-white/10"}`}
                  >
                    
                    {/* Native File Input Trigger */}
                    <input 
                      type="file" 
                      id="workspace-file" 
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    {activeFile ? (
                      <div className="space-y-4 w-full">
                        <div className="flex items-center justify-center">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center p-[1px] relative shadow-lg">
                            <div className="w-full h-full rounded-[15px] bg-slate-950 flex items-center justify-center text-neon-blue">
                              <FileText className="w-6 h-6" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-0.5 rounded-full shadow border border-slate-950">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>

                        <div className="max-w-md mx-auto">
                          <h4 className="font-semibold text-sm text-white truncate px-4">{activeFile.name}</h4>
                          <div className="flex items-center justify-center space-x-2 mt-1 text-[11px] text-slate-400 font-mono">
                            <span>{activeFile.type}</span>
                            <span>•</span>
                            <span>{activeFile.size}</span>
                          </div>
                        </div>

                        {/* Dismiss File button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            setActiveFile(null);
                            setConvertedFile(null);
                          }}
                          className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg text-[10px] font-semibold border border-white/5 relative z-20 cursor-pointer"
                        >
                          Clear File
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="p-4 rounded-full bg-slate-950 border border-white/5 text-slate-400 mb-4 shadow">
                          <UploadCloud className="w-8 h-8 text-neon-blue animate-pulse" />
                        </div>
                        <h3 className="font-semibold text-sm text-white">Drag & drop your files here</h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-[280px]">
                          Supports PDF, DOCX, JPG, PNG, PPT. Click to select files manually.
                        </p>
                      </>
                    )}
                  </div>

                  {/* PRE-LOADED SAMPLES PICKER */}
                  <div className="p-4.5 rounded-2xl bg-slate-950/50 border border-white/5 space-y-3">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-neon-blue" />
                      <span>Instant Premium Developer Samples</span>
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {SAMPLE_DOCUMENTS.map((doc, idx) => {
                        const isLoaded = activeFile?.name === doc.name;
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              setActiveFile(doc);
                              setConvertedFile(null);
                            }}
                            className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${isLoaded ? "bg-slate-900 border-neon-blue text-white shadow" : "bg-slate-950 border-white/5 text-slate-400 hover:text-slate-200"}`}
                          >
                            <span className="font-semibold truncate block">📄 {doc.name.replace(/_/g, " ")}</span>
                            <span className="text-[10px] text-slate-500 font-mono inline-block mt-0.5">{doc.size}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ACTIVE ACTION PANEL FOR ACTIVE TOOL */}
                  {activeFile && (
                    <div className="p-5 sm:p-6 rounded-3xl glass-panel relative overflow-hidden space-y-5">
                      <div className="absolute top-0 right-0 p-3 text-[10px] text-slate-500 font-mono">
                        Workflow Config
                      </div>

                      <h3 className="font-display font-bold text-sm uppercase text-slate-300 tracking-wider">
                        Configure {getToolDisplayName(activeTool)} Settings
                      </h3>

                      {/* Flex layout configuration inputs based on Active file / Active tools properties */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        
                        {/* Option block 1: Page ranges (for split, page-extract models) */}
                        {(activeTool === "split_pdf" || activeTool === "pdf_to_jpg") && (
                          <div className="space-y-1.5">
                            <label className="block text-slate-400 font-medium">Page Range Split Matrix:</label>
                            <input
                              type="text"
                              value={splitPageRange}
                              onChange={(e) => setSplitPageRange(e.target.value)}
                              placeholder="E.g. 1-3, 5, 8"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-white"
                            />
                          </div>
                        )}

                        {/* Option block 2: Rotation selection (for layout rotators) */}
                        {activeTool === "rotate_pdf" && (
                          <div className="space-y-1.5">
                            <label className="block text-slate-400 font-medium">Rotation Angle Select:</label>
                            <select
                              value={rotationAngle}
                              onChange={(e) => setRotationAngle(Number(e.target.value))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-white"
                            >
                              <option value={90}>90° Degrees Clockwise</option>
                              <option value={180}>180° Degrees Flat-Flip</option>
                              <option value={270}>270° Degrees Counter-Clockwise</option>
                            </select>
                          </div>
                        )}

                        {/* Option block 3: Lock Security hashes (for files protections) */}
                        {activeTool === "protect_pdf" && (
                          <div className="space-y-1.5">
                            <label className="block text-slate-400 font-medium">Password Lock Code:</label>
                            <input
                              type="password"
                              value={passwordProtection}
                              onChange={(e) => setPasswordProtection(e.target.value)}
                              placeholder="E.g. ••••••••"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-white"
                            />
                          </div>
                        )}

                        {/* Option block 4: Compress options */}
                        {activeTool === "compress_pdf" && (
                          <div className="space-y-1.5">
                            <label className="block text-slate-400 font-medium">Compression Density Preset:</label>
                            <select
                              value={compressionRatio}
                              onChange={(e) => setCompressionRatio(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-white"
                            >
                              <option value="balanced">Balanced Ratio (500 DPI equivalent)</option>
                              <option value="max">Max Compression (Low resolution - 150 DPI)</option>
                              <option value="proof">Legal Proof (High resolution preserving fine details)</option>
                            </select>
                          </div>
                        )}

                        {/* Standard Default option */}
                        <div className="space-y-1.5">
                          <label className="block text-slate-400 font-medium">Target Export Output format:</label>
                          <div className="px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-200">
                            {activeTool === "pdf_to_word" ? "Microsoft DOCX Document (.docx)" : 
                             activeTool === "pdf_to_jpg" ? "JPEG Photographic Frame (.jpg)" : 
                             "Standard Portable Document Format (.pdf)"}
                          </div>
                        </div>

                      </div>

                      {/* PROGRESS BAR DISPLAY DURING TICK LOADING */}
                      {isConverting && (
                        <div className="space-y-2 bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-medium">Rendering engine pipelines...</span>
                            <span className="text-neon-blue font-bold tracking-wider">{conversionProgress}%</span>
                          </div>
                          
                          {/* Inner bar */}
                          <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-150"
                              style={{ width: `${conversionProgress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* CONVERT OR TRIGGER COMPRESSION TRIGGER BUTTONS */}
                      <div className="flex items-center space-x-3.5 pt-2">
                        <button
                          onClick={triggerConversion}
                          disabled={isConverting}
                          className="flex-1 py-3.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink hover:opacity-95 text-slate-950 font-bold hover:scale-101 shadow-lg active:scale-98 transition-all px-4 rounded-xl text-xs tracking-wider uppercase select-none cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <span>Execute {getToolDisplayName(activeTool)}</span>
                        </button>

                        {convertedFile && (
                          <a
                            href={convertedFile.url}
                            download={convertedFile.name}
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Simulating downloaded local payload export of matching converted vectors. File initialized: "${convertedFile.name}"!`);
                            }}
                            className="bg-emerald-500 text-slate-950 hover:bg-emerald-400 rounded-xl px-4 py-3.5 font-bold text-xs tracking-wider uppercase flex items-center space-x-2 transition-colors select-none"
                          >
                            <FileDown className="w-4 h-4" />
                            <span>Download Export</span>
                          </a>
                        )}
                      </div>

                    </div>
                  )}

                </div>

                {/* Right Columns (Our dynamic Server-side Gemini AI panel) */}
                <div className="lg:col-span-5">
                  <AiPanel activeFile={activeFile} hasApiKey={hasApiKey} />
                </div>

              </div>

            </section>

            {/* 3. INTERACTIVE PDF TOOLS GRID */}
            <section id="tools-grid" className="py-24 relative select-none">
              
              {/* Subtle background radial grids */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-slate-950/10 pointer-events-none border-y border-white/5" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-14 text-center max-w-2xl mx-auto">
                  <div className="inline-flex items-center space-x-1 bg-neon-purple/15 border border-neon-purple/20 text-[10px] text-neon-purple py-0.5 px-3 rounded-full font-mono uppercase tracking-widest font-bold">
                    <GridComponentIcon />
                    <span>Nova Core Utility Blocks</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mt-3">
                    A Comprehensive Toolkit for <span className="text-neon-blue">Digital Document Mastery</span>
                  </h2>
                  <p className="text-slate-400 mt-2 text-xs sm:text-sm">
                    Select a block configuration preset below to dynamically shift workspace vectors and execute actions instantly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {PDF_TOOLS_REGISTRY.map((tool) => {
                    const isActive = activeTool === tool.id;
                    return (
                      <div
                        key={tool.id}
                        onClick={() => {
                          setActiveTool(tool.id);
                          handleScrollTo("workspace");
                        }}
                        className={`rounded-2xl p-5 select-none transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden cursor-pointer ${isActive ? "bg-slate-900 border border-neon-blue shadow-lg ring-[0.5px] ring-neon-blue/20" : "glass-panel hover:bg-slate-900 hover:border-white/15"}`}
                      >
                        
                        {/* Glow and Highlight decorations */}
                        <div className={`absolute -inset-2.5 rounded-2xl bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity pointer-events-none`} />

                        {/* Top alignment row */}
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-2.5 bg-gradient-to-br ${tool.color} rounded-xl text-white shadow-md`}>
                            {renderToolIcon(tool.icon, "w-4.5 h-4.5")}
                          </div>

                          {tool.badge && (
                            <span className="bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/20 text-[#00C2FF] font-mono font-bold uppercase tracking-wider text-[8px] py-0.5 px-2 rounded">
                              {tool.badge}
                            </span>
                          )}
                        </div>

                        {/* Title and details */}
                        <h4 className="font-display font-bold text-sm text-white group-hover:text-neon-blue transition-colors">
                          {tool.name}
                        </h4>
                        
                        <p className="text-slate-400 mt-1.5 text-[11px] leading-relaxed line-clamp-3">
                          {tool.description}
                        </p>

                        {/* Slide transition arrow trigger indicator */}
                        <div className="mt-4.5 flex items-center space-x-1 text-[11px] font-semibold text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Activate Tool</span>
                          <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 4. PREMIUM COMPOSITIONS FEATURES SHOWCASE */}
            <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Left Side detail panel */}
                <div className="space-y-6">
                  <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 py-1 px-3 rounded-full font-bold uppercase tracking-wide">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Uncompromising Protocols</span>
                  </div>
                  
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                    Where Secure Cryptography Meets <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">AI Intelligence</span>
                  </h2>
                  
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    PDFNova isn&apos;t just another template—it&apos;s a polished document node engineered to provide speed and total privacy over your assets. We serve millions of sub-second actions daily.
                  </p>

                  <div className="space-y-5.5 text-xs text-slate-300">
                    <div className="flex items-start">
                      <div className="p-1.5 rounded-lg bg-neon-blue/10 text-neon-blue mr-3 shrink-0 mt-0.5">
                        <CheckCircle className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">TLS 1.3 End-to-End Encryption</h4>
                        <p className="text-slate-500 mt-0.5 text-[11px]">All vector buffers undergo complete lock encryption, guarding calculations client-side and server-side.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="p-1.5 rounded-lg bg-neon-purple/10 text-neon-purple mr-3 shrink-0 mt-0.5">
                        <CheckCircle className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Gemini 3.5 Assistant Telemetry</h4>
                        <p className="text-slate-500 mt-0.5 text-[11px]">Our deep semantic parser reads structured properties, extracts items list, and translates columns automatically.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="p-1.5 rounded-lg bg-pink-500/10 text-neon-pink mr-3 shrink-0 mt-0.5">
                        <CheckCircle className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Instant Cache Erasure Logs</h4>
                        <p className="text-slate-500 mt-0.5 text-[11px]">Every file uploaded is securely swept and deleted from local files memory lists exactly 3600 seconds after task.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side visual bento box mockup panels */}
                <div className="grid grid-cols-2 gap-5 text-center relative font-mono text-[10px]">
                  
                  <div className="glass-panel p-6 rounded-3xl space-y-2 flex flex-col justify-between border-b-2 border-b-neon-blue h-44">
                    <span className="text-[28px] font-bold text-white tracking-tight">0.7s</span>
                    <span className="text-slate-400 font-semibold block text-[11px]">Typical Cloud Rendering</span>
                    <span className="text-slate-600 uppercase text-[9px] block">FASTEST RECORDED IN 2026</span>
                  </div>

                  <div className="glass-panel p-6 rounded-3xl space-y-2 flex flex-col justify-between border-b-2 border-b-neon-purple h-44">
                    <span className="text-[28px] font-bold text-white tracking-tight">256B</span>
                    <span className="text-slate-400 font-semibold block text-[11px]">AES Secure Hash</span>
                    <span className="text-slate-600 uppercase text-[9px] block">SECURITY COMPLIANT Standard</span>
                  </div>

                  <div className="glass-panel p-6 rounded-3xl space-y-2 flex flex-col justify-between border-b-2 border-b-neon-pink h-44 col-span-2">
                    <div className="flex items-center justify-between text-left">
                      <div>
                        <span className="text-white font-bold block text-sm">PROMETHEUS ENGINE RENDER</span>
                        <span className="text-slate-500 text-[10px] block mt-0.5">Ephemerial state vectors processing</span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[9px] uppercase font-bold tracking-widest animate-pulse">
                        LIVE STATE
                      </span>
                    </div>

                    <div className="w-full bg-slate-950 p-2.5 rounded-xl border border-white/5 text-left text-slate-500 space-y-1">
                      <div className="h-1 bg-neon-blue rounded w-3/4" />
                      <div className="h-1 bg-neon-purple rounded w-1/2" />
                      <div className="h-1 bg-slate-800 rounded w-5/6" />
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* 5. INTERACTIVE PRICING TABLE COMPONENT */}
            <Pricing />

            {/* 6. TESTIMONIALS SLIDER SECTION */}
            <section className="py-24 bg-slate-950/40 relative border-y border-white/5 select-none">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                
                <div className="text-center mb-16">
                  <span className="inline-flex items-center space-x-1.5 bg-neon-blue/10 border border-neon-blue/20 text-[#00C2FF] font-semibold text-xs py-1 px-3.5 rounded-full uppercase tracking-wide">
                    <Star className="w-3.5 h-3.5 fill-[#00C2FF]" />
                    <span>Global Recognition Matrix</span>
                  </span>
                  <h2 className="font-display font-bold text-3xl text-white tracking-tight mt-3">
                    Supported by Trusted <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">Startups & Teams</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Card 1 */}
                  <div className="glass-panel p-6 sm:p-7 rounded-2xl flex flex-col justify-between h-64 hover:border-white/10 transition-colors">
                    <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                      &ldquo;The conversational PDF Assistant is incredible. I uploaded our commercial lease agreement of Arthur Pendelton, and PDFNova automatically extracted the $4500 rent, due dates, and arbitration clauses in seconds. Incredible.&rdquo;
                    </p>
                    
                    <div className="flex items-center space-x-3 mt-6">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center font-bold text-xs text-white">
                        JV
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-xs">Julia Vance</h4>
                        <p className="text-slate-500 text-[10px]">VP of Operations, Aura Corp</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="glass-panel p-6 sm:p-7 rounded-2xl flex flex-col justify-between h-64 hover:border-white/10 transition-colors border-t-neon-purple border-t-2">
                    <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                      &ldquo;Deploying security standard locks on confidential cloud drafts is paramount. The Unlock PDF removes permission constraints under full AES 256-bit encryption. A life saver for our forensic compliance.&rdquo;
                    </p>
                    
                    <div className="flex items-center space-x-3 mt-6">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center font-bold text-xs text-white">
                        DV
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-xs">Dr. Daniel Vance</h4>
                        <p className="text-slate-500 text-[10px]">CTO, FluxRender Web3 Labs</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="glass-panel p-6 sm:p-7 rounded-2xl flex flex-col justify-between h-64 hover:border-white/10 transition-colors">
                    <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                      &ldquo;The compression presets are remarkable. We compressed high-resolution schematics from 42MB down to 3.8MB for tablet distribution. There was literally zero visual distortion on the vectors.&rdquo;
                    </p>
                    
                    <div className="flex items-center space-x-3 mt-6">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-pink to-neon-blue flex items-center justify-center font-bold text-xs text-white">
                        MK
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-xs">Marcus K.</h4>
                        <p className="text-slate-500 text-[10px]">Principal Architect, SolaTech Ltd</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* 7. INTERACTIVE FAQS ACCORDION SECTION */}
            <FAQ />

            {/* 8. PROACTIVE CTA & NEWSLETTER BOX */}
            <section className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
              
              <div className="rounded-3xl bg-gradient-to-r from-neon-blue/10 via-neon-purple/5 to-slate-950 p-8 sm:p-12 border border-white/5 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-72 h-44 bg-neon-purple/15 blur-[100px] rounded-full pointer-events-none" />
                
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Unlock Infinite PDF Operations Today
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-2 leading-relaxed">
                  Join thousands of developers, legal teams, and cloud architects who trust PDFNova to handle confidential documents.
                </p>

                {/* Newsletter Box Trigger form */}
                <div className="mt-8 max-w-md mx-auto">
                  {newsletterSubscribed ? (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs text-center">
                      ✓ Subscribed! You are loaded in the Nova priority notify list.
                    </div>
                  ) : (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (newsletterEmail) setNewsletterSubscribed(true);
                      }}
                      className="flex flex-wrap sm:flex-nowrap gap-2 items-center bg-slate-900 border border-white/10 p-1.5 rounded-xl text-xs sm:text-sm"
                    >
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        placeholder="Enter email to fetch security guides..."
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 bg-transparent px-3 outline-none text-white text-xs border-none"
                      />
                      <button
                        type="submit"
                        className="w-full sm:w-auto py-2.5 px-5 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-bold text-xs uppercase cursor-pointer"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/5 bg-slate-950 text-slate-400 py-12 relative select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-neon-blue animate-pulse" />
                <span className="font-display font-bold text-lg text-white">PDF<span className="text-neon-blue">Nova</span></span>
              </div>
              <p className="text-xs leading-relaxed max-w-[200px]">
                High-fidelity SaaS document converter built with modern frameworks and server-side encryption.
              </p>
              <div className="text-[10px] text-zinc-600 uppercase font-bold font-mono">
                REGISTRY: Ephemeral Container
              </div>
            </div>

            {/* Quick Links 1: Tools */}
            <div>
              <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider mb-4">Core Utilities</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => { setActiveTool("pdf_to_word"); handleScrollTo("workspace"); }} className="hover:text-neon-blue transition-colors">PDF to Word</button></li>
                <li><button onClick={() => { setActiveTool("split_pdf"); handleScrollTo("workspace"); }} className="hover:text-neon-blue transition-colors">Split PDF</button></li>
                <li><button onClick={() => { setActiveTool("compress_pdf"); handleScrollTo("workspace"); }} className="hover:text-neon-blue transition-colors">Compress PDF</button></li>
                <li><button onClick={() => { setActiveTool("ai_summarize_pdf"); handleScrollTo("workspace"); }} className="hover:text-neon-blue transition-colors">AI Summarize PDF</button></li>
              </ul>
            </div>

            {/* Quick Links 2: System navigation */}
            <div>
              <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => handleScrollTo("features")} className="hover:text-neon-blue transition-colors">Platform Security</button></li>
                <li><button onClick={() => handleScrollTo("pricing")} className="hover:text-neon-blue transition-colors">Pricing Licences</button></li>
                <li><button onClick={() => handleScrollTo("faqs")} className="hover:text-neon-blue transition-colors">FAQ Support</button></li>
                <li><button onClick={() => setCurrentView(currentView === "admin" ? "main" : "admin")} className="text-neon-pink hover:underline uppercase tracking-wide text-[10px] font-bold">Admin Console</button></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="space-y-3.5">
              <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">Compliance Security</h4>
              <p className="text-[11px] leading-relaxed">
                All uploaded document byte ranges are processed locally in ephemeral memory buffers and automatically garbage swept exactly 1 hour following actions.
              </p>
              <div className="text-[10px] text-emerald-400 font-bold tracking-wider">
                ✓ 256-bit AES ISO Compliant
              </div>
            </div>

          </div>

          <div className="pt-8 mt-12 border-t border-white/5 text-center text-xs text-zinc-600 flex flex-wrap items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} PDFNova Global Operations Corp. All server-side nodes protected.</p>
            <div className="flex space-x-4">
              <span className="hover:text-slate-300 cursor-pointer">Security Cert</span>
              <span>•</span>
              <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
              <span>•</span>
              <span className="hover:text-slate-300 cursor-pointer">Privacy Framework</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Inline fallback component for visual grids
function GridComponentIcon() {
  return (
    <svg className="w-3.5 h-3.5 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}
