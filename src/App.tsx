import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bookmark, 
  BookmarkCheck, 
  Plus, 
  Search, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  Trash2, 
  Terminal, 
  SlidersHorizontal, 
  Sparkles, 
  Globe, 
  Code2, 
  BookOpen, 
  NotebookPen, 
  Github, 
  Info,
  Layers,
  ArrowRight
} from "lucide-react";
import { PRELOADED_SKILLS, INITIAL_SAVED_LINKS, type Skill, type SavedLink } from "./data";

const T = {
  en: {
    title: "Agent Skills Registry",
    subtitle: "Explore, save, and manage custom Agent Skills from the official anthropics/skills repository, plus build your own tailored developer instruction sets.",
    savePlaceholder: "Paste any skill, template, or GitHub URL... (e.g., https://github.com/anthropics/skills)",
    saveBtn: "Save Link",
    statsTotal: "Total Catalog",
    statsBookmarks: "Bookmarked Skills",
    statsLinks: "Saved Reference Links",
    all: "All Categories",
    searchPlaceholder: "Search skills, system prompts, or metadata...",
    emptySearch: "No skills match your search query.",
    inspectPrompt: "Agent System Prompt Instruction",
    customNotes: "My Integration & Notes",
    notesPlaceholder: "Add custom configuration, API keys, example usage, or deployment scripts for your agent...",
    copied: "Copied system prompt!",
    savedSuccess: "URL saved successfully to your Link Vault!",
    createTitle: "Register Custom Skill",
    createDesc: "Draft and save your own specialized agent system instructions to expand your local directory.",
    skillName: "Skill Name",
    skillDesc: "Mô tả / Brief Description",
    skillCategory: "Category",
    skillPrompt: "System Prompt",
    btnCreate: "Create Skill",
    savedLinksTitle: "Reference Links & Vault",
    savedLinksDesc: "A locally persistent registry of reference repositories and bookmarked URLs.",
    notesSaved: "Ghi chú đã tự động lưu!",
    customBadge: "User Custom",
    guideTitle: "How to Deploy Agent Skills",
    guideText: "Agent Skills are standardized instruction sets that constrain and guide developer agents (like Claude Code, Claude.ai, or custom setups). Click a skill card to inspect its system instructions, copy the prompt, or add custom integration notes.",
    exportMd: "Export Markdown",
    noSkillsSelected: "Select a skill to inspect",
    viewOnGithub: "View on GitHub",
    deleteSkillConfirm: "Are you sure you want to delete this custom skill?",
    playgroundTitle: "Simulated Agent Output",
    playgroundPrompt: "Example instruction and output response using this skill set:",
    licenseLabel: "License"
  },
  vi: {
    title: "Sổ tay Agent Skills",
    subtitle: "Khám phá, sao lưu và quản lý các Agent Skills từ kho lưu trữ chính thức của Anthropic, đồng thời tự biên soạn các bộ chỉ dẫn hệ thống tối ưu nhất.",
    savePlaceholder: "Dán bất kỳ link skill, template hoặc GitHub URL... (Ví dụ: https://github.com/anthropics/skills)",
    saveBtn: "Lưu lại",
    statsTotal: "Tổng số Skill",
    statsBookmarks: "Skill Đã Đánh Dấu",
    statsLinks: "Link Đã Lưu",
    all: "Tất cả Danh mục",
    searchPlaceholder: "Tìm kiếm tên skill, chỉ dẫn hệ thống hoặc ghi chú...",
    emptySearch: "Không có skill nào khớp với tìm kiếm.",
    inspectPrompt: "System Prompt Chỉ dẫn Hệ thống",
    customNotes: "Ghi chú & Cấu hình Triển khai",
    notesPlaceholder: "Thêm ghi chú, API keys cấu hình, lệnh run hoặc câu lệnh deploy custom cho agent của bạn...",
    copied: "Đã sao chép prompt hệ thống!",
    savedSuccess: "Đã lưu đường dẫn thành công vào Kho tài liệu!",
    createTitle: "Đăng ký Skill Tùy chỉnh",
    createDesc: "Soạn thảo và đăng ký các bộ chỉ dẫn chuyên dụng của riêng bạn để mở rộng thư viện.",
    skillName: "Tên Skill",
    skillDesc: "Mô tả ngắn gọn",
    skillCategory: "Danh mục",
    skillPrompt: "System Prompt Chỉ dẫn",
    btnCreate: "Đăng ký Công cụ",
    savedLinksTitle: "Kho Lưu trữ URL & Tài nguyên",
    savedLinksDesc: "Kho lưu trữ các đường dẫn tham khảo hữu ích và link GitHub đã đánh dấu.",
    notesSaved: "Tự động lưu ghi chú thành công!",
    customBadge: "Người dùng tạo",
    guideTitle: "Cách Triển khai Agent Skills",
    guideText: "Agent Skills là các bộ chỉ dẫn chuẩn hóa giúp định hướng các agent tự trị (như Claude Code, Claude.ai, hoặc setup API). Chọn một skill ở danh sách để đọc cấu trúc chỉ dẫn, sao chép prompt, hoặc viết ghi chú triển khai.",
    exportMd: "Xuất File Markdown",
    noSkillsSelected: "Chọn một skill để xem thông tin",
    viewOnGithub: "Xem trên GitHub",
    deleteSkillConfirm: "Bạn có chắc chắn muốn xóa skill tùy chỉnh này?",
    playgroundTitle: "Mô phỏng Output của Agent",
    playgroundPrompt: "Ví dụ yêu cầu và phản hồi mẫu của Agent khi sử dụng skill:",
    licenseLabel: "Bản quyền"
  }
};

export default function App() {
  // --- States ---
  const [language, setLanguage] = useState<"en" | "vi">(() => {
    const saved = localStorage.getItem("agent_skills_lang");
    return (saved === "en" || saved === "vi") ? saved : "vi"; // Default to VI
  });

  const [skills, setSkills] = useState<Skill[]>(() => {
    const saved = localStorage.getItem("agent_skills_data");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return PRELOADED_SKILLS;
  });

  const [savedLinks, setSavedLinks] = useState<SavedLink[]>(() => {
    const saved = localStorage.getItem("agent_skills_links");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SAVED_LINKS;
  });

  const [customNotes, setCustomNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("agent_skills_notes");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return {};
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem("agent_skills_bookmarks");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return ["frontend-design"]; // Default bookmarked item
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>("frontend-design");
  const [inputUrl, setInputUrl] = useState("");
  
  // Custom skill form states
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillDesc, setNewSkillDesc] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("UI & Design");
  const [newSkillPrompt, setNewSkillPrompt] = useState("");

  // Toast feedback state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // --- Effects for LocalStorage Sync ---
  useEffect(() => {
    localStorage.setItem("agent_skills_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("agent_skills_data", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem("agent_skills_links", JSON.stringify(savedLinks));
  }, [savedLinks]);

  useEffect(() => {
    localStorage.setItem("agent_skills_notes", JSON.stringify(customNotes));
  }, [customNotes]);

  useEffect(() => {
    localStorage.setItem("agent_skills_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // --- Utility functions ---
  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const currentT = T[language];

  // Derive categories dynamically
  const categories = useMemo(() => {
    const cats = new Set(skills.map(s => s.category));
    return [currentT.all, ...Array.from(cats)];
  }, [skills, language, currentT.all]);

  // Filter skills based on search & category
  const filteredSkills = useMemo(() => {
    return skills.filter(s => {
      const matchesSearch = 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.systemPrompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (customNotes[s.id] || "").toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === currentT.all || 
        s.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [skills, searchQuery, selectedCategory, customNotes, currentT.all]);

  // Find currently inspected skill
  const inspectedSkill = useMemo(() => {
    return skills.find(s => s.id === selectedSkillId) || skills[0] || null;
  }, [skills, selectedSkillId]);

  // --- Handlers ---
  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    let parsedTitle = inputUrl;
    let finalCategory: SavedLink["category"] = "Custom";

    try {
      const urlObj = new URL(inputUrl);
      if (urlObj.hostname.includes("github.com")) {
        finalCategory = "Repository";
        const pathParts = urlObj.pathname.split("/").filter(Boolean);
        if (pathParts.length >= 2) {
          parsedTitle = `${pathParts[0]}/${pathParts[1]}`;
          if (pathParts.includes("skills") || pathParts.includes("tree") || pathParts.includes("blob")) {
            finalCategory = "Skill";
            parsedTitle += ` ➜ ${pathParts[pathParts.length - 1]}`;
          }
        }
      } else {
        parsedTitle = urlObj.hostname + (urlObj.pathname !== "/" ? urlObj.pathname.slice(0, 15) + "..." : "");
      }
    } catch (err) {
      showToast(language === "en" ? "Please paste a valid URL." : "Vui lòng nhập đường dẫn hợp lệ.", "error");
      return;
    }

    const newLink: SavedLink = {
      id: Math.random().toString(36).substr(2, 9),
      url: inputUrl,
      title: parsedTitle,
      savedAt: new Date().toISOString(),
      category: finalCategory,
      notes: language === "en" ? "User bookmarked source link." : "Đường dẫn nguồn đã lưu lại."
    };

    setSavedLinks(prev => [newLink, ...prev]);
    setInputUrl("");
    showToast(currentT.savedSuccess, "success");
  };

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarks(prev => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter(b => b !== id) : [...prev, id];
      showToast(
        language === "en" 
          ? (exists ? "Removed from bookmarks." : "Skill added to bookmarks!") 
          : (exists ? "Đã gỡ khỏi đánh dấu." : "Đã thêm skill vào sổ tay!"),
        "success"
      );
      return updated;
    });
  };

  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    showToast(currentT.copied, "success");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim() || !newSkillPrompt.trim()) {
      showToast(
        language === "en" ? "Skill name and system prompt are required." : "Tên skill và system prompt là bắt buộc.",
        "error"
      );
      return;
    }

    const newId = "custom-" + Math.random().toString(36).substr(2, 9);
    const customSkill: Skill = {
      id: newId,
      name: newSkillName,
      description: newSkillDesc || (language === "en" ? "Custom user-crafted agent instruction set." : "Bộ chỉ dẫn tùy chỉnh do người dùng xây dựng."),
      category: newSkillCategory,
      systemPrompt: newSkillPrompt,
      githubUrl: "",
      license: "Custom Local License",
      isCustom: true
    };

    setSkills(prev => [customSkill, ...prev]);
    setNewSkillName("");
    setNewSkillDesc("");
    setNewSkillPrompt("");
    setSelectedSkillId(newId);
    showToast(
      language === "en" ? "Custom Agent Skill registered successfully!" : "Đã đăng ký Agent Skill tùy chỉnh thành công!",
      "success"
    );
  };

  const handleDeleteSkill = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(currentT.deleteSkillConfirm)) {
      setSkills(prev => prev.filter(s => s.id !== id));
      setBookmarks(prev => prev.filter(b => b !== id));
      if (selectedSkillId === id) {
        setSelectedSkillId("frontend-design");
      }
      showToast(
        language === "en" ? "Custom skill deleted." : "Đã xóa skill tùy chỉnh thành công.",
        "info"
      );
    }
  };

  const handleDeleteLink = (id: string) => {
    setSavedLinks(prev => prev.filter(l => l.id !== id));
    showToast(
      language === "en" ? "Link removed from Vault." : "Đã xóa liên kết khỏi kho lưu trữ.",
      "info"
    );
  };

  const exportAsMarkdown = (skill: Skill) => {
    const mdContent = `---
name: ${skill.name}
description: ${skill.description}
category: ${skill.category}
license: ${skill.license}
source: ${skill.githubUrl || "Local System"}
---

# ${skill.name}

> ${skill.description}

## System Instructions

\`\`\`markdown
${skill.systemPrompt}
\`\`\`

${customNotes[skill.id] ? `\n## My Implementation Notes\n\n${customNotes[skill.id]}\n` : ""}
`;
    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${skill.id}-skill.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(
      language === "en" ? "Markdown exported successfully!" : "Đã xuất file Markdown thành công!",
      "success"
    );
  };

  return (
    <div id="agent-skills-app" className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 py-10 px-4 sm:px-6 lg:px-8">
      {/* Toast notification overlay */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md ${
              toast.type === "success" 
                ? "bg-indigo-950/90 border-indigo-500/30 text-indigo-300"
                : toast.type === "error"
                ? "bg-rose-950/90 border-rose-500/30 text-rose-300"
                : "bg-slate-900/90 border-slate-800 text-slate-300"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${
              toast.type === "success" ? "bg-indigo-400" : toast.type === "error" ? "bg-rose-400" : "bg-slate-400"
            }`} />
            <p className="text-sm font-medium">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* --- Header Section --- */}
        <header id="header-section" className="relative rounded-2xl border border-slate-800 bg-[#020617]/55 backdrop-blur-md p-6 sm:p-8 overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-60 h-20 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20">
                  <Terminal className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
                    v2.1_official
                  </span>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-400">
                      Live Tracker
                    </span>
                  </div>
                </div>
              </div>
              
              <h1 className="mt-3 text-3xl font-bold tracking-tight font-display text-white sm:text-4xl bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                {currentT.title}
              </h1>
              <p className="mt-2 text-sm text-slate-400 max-w-2xl leading-relaxed">
                {currentT.subtitle}
              </p>
            </div>

            {/* Language & Action panel */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-center">
              <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setLanguage("vi")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                    language === "vi" 
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  Tiếng Việt
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                    language === "en" 
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  English
                </button>
              </div>

              <a 
                href="https://github.com/anthropics/skills" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#020617] border border-slate-800 hover:border-slate-700 rounded-xl transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Source</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">{currentT.statsTotal}</div>
                <div className="text-xl font-bold font-mono text-indigo-400">{skills.length} <span className="text-xs text-slate-500">skills</span></div>
              </div>
            </div>
            
            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <BookmarkCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">{currentT.statsBookmarks}</div>
                <div className="text-xl font-bold font-mono text-cyan-400">{bookmarks.length} <span className="text-xs text-slate-500">active</span></div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">{currentT.statsLinks}</div>
                <div className="text-xl font-bold font-mono text-emerald-400">{savedLinks.length} <span className="text-xs text-slate-500">links</span></div>
              </div>
            </div>
          </div>
        </header>

        {/* --- Quick Save Link / Lưu Lại Section --- */}
        <section id="url-saver-bar" className="bg-slate-900/50 rounded-xl border border-slate-800 p-5">
          <div className="max-w-3xl">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              {language === "en" ? "Archive / Quick-Save Link Vault" : "Lưu trữ nhanh URL / Lưu lại Sổ tay"}
            </h3>
            
            <form onSubmit={handleSaveUrl} className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-500">
                  <Github className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder={currentT.savePlaceholder}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-sm font-mono text-slate-200 placeholder-slate-600 transition"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl transition text-sm flex items-center gap-1.5 whitespace-nowrap shadow-lg shadow-indigo-500/10"
              >
                <Plus className="w-4 h-4" />
                <span>{currentT.saveBtn}</span>
              </button>
            </form>
          </div>
        </section>

        {/* --- Main Dual-Panel Workspace --- */}
        <main id="workspace-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- Left Column: Catalog (7/12 cols) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Filter & Search Bar */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-3.5">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={currentT.searchPlaceholder}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition"
                  />
                </div>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono self-end sm:self-center">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filtered: {filteredSkills.length}</span>
                </div>
              </div>

              {/* Category pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                      selectedCategory === cat 
                        ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/30 shadow-sm" 
                        : "text-slate-400 hover:text-white bg-slate-950/40 border border-transparent"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Catalog List */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-2xl border border-slate-850 bg-slate-900/10 p-12 text-center"
                  >
                    <Info className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 text-sm font-medium">{currentT.emptySearch}</p>
                  </motion.div>
                ) : (
                  filteredSkills.map((skill) => {
                    const isSelected = selectedSkillId === skill.id;
                    const isBookmarked = bookmarks.includes(skill.id);
                    return (
                      <motion.div
                        key={skill.id}
                        layoutId={`skill-card-${skill.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setSelectedSkillId(skill.id)}
                        className={`group relative rounded-xl border p-5 cursor-pointer transition-all duration-300 ${
                          isSelected 
                            ? "bg-indigo-600/10 border-indigo-500/30 shadow-lg ring-1 ring-indigo-500/20" 
                            : "bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 hover:border-slate-650"
                        }`}
                      >
                        {/* Selected Indicator Bar */}
                        {isSelected && (
                          <div className="absolute left-0 top-5 bottom-5 w-1 bg-gradient-to-b from-indigo-500 to-indigo-600 rounded-r" />
                        )}

                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                skill.isCustom 
                                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                  : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                              }`}>
                                {skill.isCustom ? currentT.customBadge : skill.category}
                              </span>
                              {isBookmarked && (
                                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded">
                                  <Bookmark className="w-2.5 h-2.5 fill-current" />
                                  <span>Saved</span>
                                </span>
                              )}
                            </div>

                            <h3 className="text-base font-semibold text-white tracking-tight mt-2.5 font-display flex items-center gap-1.5">
                              {skill.name}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                              {skill.description}
                            </p>
                          </div>

                          {/* Quick Card Controls */}
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => toggleBookmark(skill.id, e)}
                              className={`p-2 rounded-lg transition-all ${
                                isBookmarked 
                                  ? "text-cyan-400 bg-cyan-950/40 border border-cyan-500/30" 
                                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/50"
                              }`}
                              title={language === "en" ? "Bookmark Skill" : "Đánh dấu Skill"}
                            >
                              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopyPrompt(skill.systemPrompt, skill.id);
                              }}
                              className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-slate-800/50 transition"
                              title="Copy System Prompt"
                            >
                              {copiedId === skill.id ? <Check className="w-4 h-4 text-indigo-400" /> : <Copy className="w-4 h-4" />}
                            </button>

                            {skill.isCustom && (
                              <button
                                type="button"
                                onClick={(e) => handleDeleteSkill(skill.id, e)}
                                className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800/50 transition"
                                title="Delete Skill"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}

                            <div className="text-slate-600 group-hover:text-slate-300 pl-1 transition-all">
                              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* --- Right Column: Prompt & Notes Inspector (5/12 cols) --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-6">
            
            <div id="inspector-card" className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-600" />
              
              {inspectedSkill ? (
                <div className="space-y-5">
                  
                  {/* Inspector Header */}
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-400">
                          {inspectedSkill.category}
                        </span>
                        <span className="text-slate-700 font-mono text-[10px]">•</span>
                        <span className="text-[10px] uppercase font-mono text-slate-400">
                          {inspectedSkill.license}
                        </span>
                      </div>
                      
                      <h2 className="text-xl font-bold text-white tracking-tight font-display mt-1.5">
                        {inspectedSkill.name}
                      </h2>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(inspectedSkill.id)}
                        className={`p-2 rounded-lg border transition ${
                          bookmarks.includes(inspectedSkill.id)
                            ? "bg-indigo-950/50 border-indigo-500/30 text-indigo-400"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-250"
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarks.includes(inspectedSkill.id) ? "fill-current" : ""}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => exportAsMarkdown(inspectedSkill)}
                        className="px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>MD</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-850">
                    {inspectedSkill.description}
                  </p>

                  {/* System Prompt Code Box */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                        {currentT.inspectPrompt}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(inspectedSkill.systemPrompt, inspectedSkill.id)}
                        className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 px-2 py-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 transition"
                      >
                        {copiedId === inspectedSkill.id ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Prompt</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="relative rounded-xl overflow-hidden border border-slate-800">
                      <textarea
                        readOnly
                        value={inspectedSkill.systemPrompt}
                        className="w-full h-64 bg-slate-950 text-slate-300 p-4 font-mono text-[11px] leading-relaxed resize-none focus:outline-none select-all"
                      />
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-[9px] font-mono text-slate-500">
                        {inspectedSkill.systemPrompt.length} chars
                      </div>
                    </div>
                  </div>

                  {/* Custom Note-taking Area */}
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between items-center">
                      <label htmlFor="custom-notes-area" className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                        <NotebookPen className="w-3.5 h-3.5 text-cyan-400" />
                        {currentT.customNotes}
                      </label>
                      <span className="text-[10px] text-indigo-400 font-medium">
                        {currentT.notesSaved}
                      </span>
                    </div>

                    <textarea
                      id="custom-notes-area"
                      value={customNotes[inspectedSkill.id] || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomNotes(prev => ({
                          ...prev,
                          [inspectedSkill.id]: val
                        }));
                      }}
                      placeholder={currentT.notesPlaceholder}
                      className="w-full h-24 bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-xl p-3 text-xs text-slate-200 placeholder-slate-650 leading-relaxed resize-none transition"
                    />
                  </div>

                  {/* Sample Usage Conversational Preview */}
                  {inspectedSkill.exampleUsage && (
                    <div className="border-t border-slate-800 pt-4 mt-4 space-y-2.5">
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                        {currentT.playgroundTitle}
                      </span>
                      
                      <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3 space-y-2 text-xs">
                        <div className="text-slate-400 italic">
                          <span className="font-semibold text-indigo-400 font-mono">User:</span> "{inspectedSkill.exampleUsage.instruction}"
                        </div>
                        <div className="text-slate-300 font-mono text-[10px] pl-3 border-l-2 border-slate-800 leading-normal whitespace-pre-wrap">
                          {inspectedSkill.exampleUsage.response}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Reference URL */}
                  {inspectedSkill.githubUrl && (
                    <div className="pt-2 flex justify-end">
                      <a 
                        href={inspectedSkill.githubUrl} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1 transition"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{currentT.viewOnGithub}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  )}

                </div>
              ) : (
                <div className="py-20 text-center">
                  <Info className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">{currentT.noSkillsSelected}</p>
                </div>
              )}
            </div>

            {/* Guide Card */}
            <div id="guide-box" className="rounded-xl border border-slate-800 bg-slate-900/20 p-5 space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-indigo-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>{currentT.guideTitle}</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {currentT.guideText}
              </p>
            </div>

          </div>

        </main>

        {/* --- Bottom Row Grid: Vault Links & Create Custom Skill --- */}
        <section id="additional-sections" className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-800">
          
          {/* Saved Link Vault (Left Panel) */}
          <div id="saved-links-vault" className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white font-display tracking-tight flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-indigo-400" />
                <span>{currentT.savedLinksTitle}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {currentT.savedLinksDesc}
              </p>
            </div>

            <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
              {savedLinks.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-6 text-center">
                  {language === "en" ? "Vault is empty. Paste URLs above to populate." : "Kho lưu trữ trống. Hãy dán link ở trên để lưu lại."}
                </p>
              ) : (
                savedLinks.map((link) => (
                  <div 
                    key={link.id} 
                    className="group flex justify-between items-start gap-4 p-3 bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-xl transition"
                  >
                    <div className="space-y-1 overflow-hidden">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                          link.category === "Repository" 
                            ? "bg-slate-800 text-slate-300 border border-slate-700" 
                            : "bg-indigo-950/60 text-indigo-400 border border-indigo-900"
                        }`}>
                          {link.category}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {new Date(link.savedAt).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <a 
                        href={link.url} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="text-xs font-bold text-slate-200 hover:text-indigo-400 transition-all flex items-center gap-1 truncate"
                      >
                        <span className="truncate">{link.title}</span>
                        <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-40 group-hover:opacity-100" />
                      </a>
                      
                      <p className="text-[11px] text-slate-500 truncate">
                        {link.url}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteLink(link.id)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition self-center"
                      title="Remove URL"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Create Custom Skill Form (Right Panel) */}
          <div id="create-custom-skill" className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white font-display tracking-tight flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-400" />
                <span>{currentT.createTitle}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {currentT.createDesc}
              </p>
            </div>

            <form onSubmit={handleCreateSkill} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="input-skill-name" className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                    {currentT.skillName} *
                  </label>
                  <input
                    id="input-skill-name"
                    type="text"
                    required
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g. Code Refactorer"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="input-skill-category" className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                    {currentT.skillCategory}
                  </label>
                  <select
                    id="input-skill-category"
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="UI & Design">UI & Design</option>
                    <option value="APIs & Core">APIs & Core</option>
                    <option value="Web Apps">Web Apps</option>
                    <option value="QA & Testing">QA & Testing</option>
                    <option value="Documents & Data">Documents & Data</option>
                    <option value="Custom Workflows">Custom Workflows</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-skill-desc" className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                  {currentT.skillDesc}
                </label>
                <input
                  id="input-skill-desc"
                  type="text"
                  value={newSkillDesc}
                  onChange={(e) => setNewSkillDesc(e.target.value)}
                  placeholder="Short description of what the agent uses this skill for..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-skill-prompt" className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                  {currentT.skillPrompt} *
                </label>
                <textarea
                  id="input-skill-prompt"
                  required
                  rows={4}
                  value={newSkillPrompt}
                  onChange={(e) => setNewSkillPrompt(e.target.value)}
                  placeholder="Write full system prompt instructions, context guidelines, and tool boundary guidelines here..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-xs transition duration-200 flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/10"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{currentT.btnCreate}</span>
              </button>
            </form>
          </div>

        </section>

      </div>
    </div>
  );
}
