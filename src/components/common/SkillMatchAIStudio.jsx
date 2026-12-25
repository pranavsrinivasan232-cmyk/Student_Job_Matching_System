import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  MessageSquare,
  Mic,
  MicOff,
  Moon,
  Paperclip,
  PanelLeft,
  Pencil,
  Plus,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Square,
  Sun,
  Terminal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { generateCareerAiResponse } from '../../lib/aiCareerEngine';
import Bot3DIcon from './Bot3DIcon';

const THREADS_STORAGE_KEY = 'skillmatch_milo_gemini_threads_v2';

const GEMINI_GRADIENT =
  'linear-gradient(135deg, #4285F4 0%, #9B72CB 52%, #D96570 100%)';

const MODELS = [
  { id: 'auto', name: 'Milo Auto', badge: 'Smart Router' },
  { id: 'flash', name: 'Milo 2.5 Flash', badge: 'Fast' },
  { id: 'pro', name: 'Milo 2.5 Pro', badge: 'Reasoning' },
  { id: 'research', name: 'Milo Deep Research', badge: '10/10 Depth' },
];

const GEMS = [
  { id: 'general', label: 'Gemini General' },
  { id: 'analyst', label: 'Match Analyst' },
  { id: 'interview-coach', label: 'Interview Coach' },
  { id: 'resume-editor', label: 'Cover & Resume' },
  { id: 'project-architect', label: 'Project Architect' },
];

const MODES = ['Ask', 'Plan', 'Build'];

const TONE_MODIFIERS = [
  { id: 'shorter', label: 'Shorter' },
  { id: 'detailed', label: 'More detailed' },
  { id: 'simpler', label: 'Simpler' },
  { id: 'professional', label: 'Professional' },
];

const SLASH_COMMANDS = [
  { cmd: '/matches', desc: 'Rank my top AI job matches' },
  { cmd: '/gaps', desc: 'Analyze missing skills & 14-day sprint' },
  { cmd: '/coverletter', desc: 'Draft tailored cover letter canvas' },
  { cmd: '/interview', desc: 'Mock technical & STAR interview kit' },
  { cmd: '/project', desc: 'Build portfolio project to close gaps' },
  { cmd: '/quiz', desc: '3-question practice placement quiz' },
  { cmd: '/resume', desc: 'Audit profile strength & resume signals' },
  { cmd: '/assessments', desc: 'Recommended skill badges & awards' },
  { cmd: '/applications', desc: 'Check live application statuses' },
  { cmd: '/clear', desc: 'Start a fresh Gemini conversation' },
];

const STARTER_PROMPTS = {
  student: [
    { title: '1. Top Job Matches', prompt: 'What are my top job matches based on my skills?', subtitle: 'Score & rank live roles' },
    { title: '2. Skill Gap Sprint', prompt: 'What skills am I missing for my #1 match and how do I learn them?', subtitle: '14-day upskilling plan' },
    { title: '3. Cover Letter Canvas', prompt: 'Draft a cover letter for my top matched job.', subtitle: 'Tailored to your projects' },
    { title: '4. Mock Interview Coach', prompt: 'Give me technical and STAR interview prep questions.', subtitle: 'Role-specific practice' },
    { title: '5. Project Architect', prompt: 'Suggest a portfolio project idea to close my skill gaps.', subtitle: 'GitHub capstone blueprint' },
    { title: '6. Practice Quiz', prompt: 'Test me with a quick practice quiz.', subtitle: 'Instant placement MCQs' },
    { title: '7. Resume Audit', prompt: 'How can I boost my resume and profile strength?', subtitle: 'Score & impact checklist' },
    { title: '8. Salary & Stipend', prompt: 'Compare stipend and salary packages for my top matches.', subtitle: 'Compensation snapshot' },
    { title: '9. Remote & Locations', prompt: 'Show remote or Bengaluru job opportunities matching me.', subtitle: 'Workplace & city filter' },
    { title: '10. Assessments & Awards', prompt: 'Which skill assessments should I take next?', subtitle: 'Earn verified certificates' },
  ],
  employer: [
    { title: 'Draft Job Description', prompt: 'Draft a Software Developer Intern job description for our team.', subtitle: 'Structured campus JD' },
    { title: 'Applicant Pipeline', prompt: 'How many applicants do we have and who is shortlisted?', subtitle: 'Live ATS screening' },
    { title: 'Active Job Listings', prompt: 'Show my active job listings.', subtitle: 'Open campus roles' },
    { title: 'Campus Hiring Playbook', prompt: 'Tips to attract top engineering students.', subtitle: 'Optimize job matches' },
  ],
  admin: [
    { title: 'Platform Summary', prompt: 'Give me a platform analytics summary.', subtitle: 'Placement Cell telemetry' },
    { title: 'Moderation Queue', prompt: 'Any jobs needing moderation?', subtitle: 'Listings under review' },
    { title: 'Skill Taxonomy', prompt: 'How many skills in catalogue?', subtitle: 'Master skill index' },
    { title: 'Ecosystem Snapshot', prompt: 'Summarize active job opportunities across companies.', subtitle: 'Full campus overview' },
  ],
};

const getNowTimeLabel = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const createMsgId = (prefix) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

function createEmptyThread() {
  return {
    id: `thread-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: 'New Milo AI Chat',
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

function GeminiSparkleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="miloGeminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="52%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12.8 7.1 16.9 11.2 22 12C16.9 12.8 12.8 16.9 12 22C11.2 16.9 7.1 12.8 2 12C7.1 11.2 11.2 7.1 12 2Z"
        fill="url(#miloGeminiGrad)"
      />
    </svg>
  );
}

function FormattedMarkdown({ text, isDark }) {
  const [copiedBlock, setCopiedBlock] = useState(null);

  const segments = useMemo(() => {
    const raw = text || '';
    const codeRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g;
    const out = [];
    let lastIndex = 0;
    let match;
    while ((match = codeRegex.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        out.push({ type: 'text', content: raw.slice(lastIndex, match.index) });
      }
      out.push({ type: 'code', lang: match[1] || 'text', content: match[2].trimEnd() });
      lastIndex = codeRegex.lastIndex;
    }
    if (lastIndex < raw.length) {
      out.push({ type: 'text', content: raw.slice(lastIndex) });
    }
    return out;
  }, [text]);

  const renderInline = (line) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className={isDark ? 'font-bold text-white' : 'font-bold text-slate-950'}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={idx} className={isDark ? 'italic text-purple-200' : 'italic text-purple-800'}>
            {part.slice(1, -1)}
          </em>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={idx}
            className={`px-1.5 py-0.5 rounded font-mono text-[12px] ${
              isDark ? 'bg-white/10 text-cyan-300' : 'bg-blue-50 text-[#1a73e8]'
            }`}
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {segments.map((seg, sIdx) => {
        if (seg.type === 'code') {
          return (
            <div
              key={sIdx}
              className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0d1117] text-slate-100 shadow-sm my-2"
            >
              <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-900/90 border-b border-slate-800 text-[11px] text-slate-400 font-mono">
                <span>{seg.lang}</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(seg.content);
                      setCopiedBlock(sIdx);
                      window.setTimeout(() => setCopiedBlock(null), 1500);
                    } catch {
                      // Ignore clipboard errors
                    }
                  }}
                  className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedBlock === sIdx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {seg.content}
              </pre>
            </div>
          );
        }

        const lines = seg.content.split('\n');
        return (
          <div key={sIdx} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              if (!line.trim()) return <div key={lIdx} className="h-1" />;
              return (
                <p key={lIdx} className="whitespace-pre-wrap break-words">
                  {renderInline(line)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function SkillMatchAIStudio({ onNavigateTab }) {
  const { isAuthenticated, role, currentUser } = useAuth();
  const {
    studentProfile,
    employerProfile,
    jobs,
    applications,
    assessments,
    skillsCatalogue,
    profileStrength,
    addToast,
  } = useApp();

  const [threads, setThreads] = useState(() => {
    try {
      const saved = localStorage.getItem(THREADS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [createEmptyThread()];
  });

  const [activeThreadId, setActiveThreadId] = useState(() => threads[0]?.id || '');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);

  const [inputValue, setInputValue] = useState('');
  const [mode, setMode] = useState('Ask');
  const [selectedModelId, setSelectedModelId] = useState('pro');
  const [activeGem, setActiveGem] = useState('general');
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);

  const [isStreaming, setIsStreaming] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [feedbackById, setFeedbackById] = useState({});
  const [expandedThinking, setExpandedThinking] = useState({});
  const [openToneMenuId, setOpenToneMenuId] = useState(null);
  const [editingMsgId, setEditingMsgId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const bottomScrollRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamCancelRef = useRef(false);
  const streamTimerRef = useRef(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) || threads[0],
    [threads, activeThreadId]
  );

  const selectedModel = useMemo(
    () => MODELS.find((m) => m.id === selectedModelId) || MODELS[2],
    [selectedModelId]
  );

  const roleKey = role === 'employer' ? 'employer' : role === 'admin' ? 'admin' : 'student';
  const starterPrompts = STARTER_PROMPTS[roleKey] || STARTER_PROMPTS.student;
  const firstName = (currentUser?.name || studentProfile?.fullName || 'there').split(' ')[0];

  const matchingCommands = useMemo(() => {
    if (!inputValue.startsWith('/')) return [];
    const term = inputValue.toLowerCase();
    return SLASH_COMMANDS.filter((c) => c.cmd.startsWith(term));
  }, [inputValue]);

  useEffect(() => {
    try {
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
  }, [threads]);

  useEffect(() => {
    bottomScrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeThread?.messages?.length, isStreaming]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [inputValue]);

  useEffect(() => {
    return () => {
      streamCancelRef.current = true;
      if (streamTimerRef.current) window.clearTimeout(streamTimerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopStreaming = useCallback(() => {
    streamCancelRef.current = true;
    if (streamTimerRef.current) {
      window.clearTimeout(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
    setThreads((prev) =>
      prev.map((t) => ({
        ...t,
        messages: t.messages.map((m) => (m.streaming ? { ...m, streaming: false } : m)),
      }))
    );
  }, []);

  const speakText = useCallback(
    (text) => {
      if (!voiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const plain = text.replace(/\*\*/g, '').replace(/`/g, '').replace(/```[\s\S]*?```/g, '');
        const utterance = new SpeechSynthesisUtterance(plain);
        utterance.rate = 1.04;
        window.speechSynthesis.speak(utterance);
      } catch {
        // Ignore TTS errors
      }
    },
    [voiceOutputEnabled]
  );

  const handleNewChat = () => {
    stopStreaming();
    const fresh = createEmptyThread();
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(fresh.id);
    setInputValue('');
    setAttachedFiles([]);
    setEditingMsgId(null);
    setOpenToneMenuId(null);
  };

  const handleDeleteThread = (e, threadId) => {
    e.stopPropagation();
    setThreads((prev) => {
      const remaining = prev.filter((t) => t.id !== threadId);
      if (remaining.length === 0) {
        const fresh = createEmptyThread();
        setActiveThreadId(fresh.id);
        return [fresh];
      }
      if (threadId === activeThreadId) {
        setActiveThreadId(remaining[0].id);
      }
      return remaining;
    });
  };

  const runAssistantResponse = async (
    threadId,
    promptText,
    filesToUse,
    baseMessages,
    toneModifier = null
  ) => {
    streamCancelRef.current = false;
    setIsStreaming(true);

    const aiMsgId = createMsgId('ai');
    const placeholderAi = {
      id: aiMsgId,
      sender: 'ai',
      timestamp: getNowTimeLabel(),
      text: '',
      modelLabel: `${selectedModel.name} · ${mode}`,
      streaming: true,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, updatedAt: new Date().toISOString(), messages: [...baseMessages, placeholderAi] }
          : t
      )
    );

    const reply = await generateCareerAiResponse({
      query: promptText,
      files: filesToUse,
      attachedFiles: filesToUse.map((f) => f.name),
      mode,
      modelName: selectedModel.name,
      effort: selectedModelId === 'research' ? 'Max' : 'High',
      autoMode: selectedModelId === 'auto',
      gem: activeGem,
      toneModifier,
      isAuthenticated,
      role: roleKey,
      currentUser,
      studentProfile,
      employerProfile,
      jobs,
      applications,
      assessments,
      skillsCatalogue,
      profileStrength,
      history: baseMessages,
    });

    if (streamCancelRef.current) return;

    const fullText = reply.text || '';
    const tokens = fullText.split(/(\s+)/);
    let cursor = 0;

    const stepStream = () => {
      if (streamCancelRef.current) return;
      cursor = Math.min(tokens.length, cursor + 3);
      const partial = tokens.slice(0, cursor).join('');
      const finished = cursor >= tokens.length;

      setThreads((prev) =>
        prev.map((t) => {
          if (t.id !== threadId) return t;
          return {
            ...t,
            messages: t.messages.map((m) =>
              m.id === aiMsgId
                ? {
                    ...m,
                    text: partial,
                    streaming: !finished,
                    thinkingSteps: reply.thinkingSteps,
                    matchCards: finished ? reply.matchCards : undefined,
                    actionLabel: finished ? reply.actionLabel : undefined,
                    actionTab: finished ? reply.actionTab : undefined,
                    followUps: finished ? reply.followUps : undefined,
                  }
                : m
            ),
          };
        })
      );

      if (!finished) {
        streamTimerRef.current = window.setTimeout(stepStream, 18);
      } else {
        setIsStreaming(false);
        speakText(fullText);
      }
    };

    stepStream();
  };

  const handleSend = async (overrideText) => {
    const raw = (overrideText !== undefined ? overrideText : inputValue).trim();
    if ((!raw && attachedFiles.length === 0) || isStreaming) return;

    if (raw.toLowerCase() === '/clear') {
      handleNewChat();
      return;
    }

    const currentThreadId = activeThread.id;
    const filesSnapshot = [...attachedFiles];
    const userMsg = {
      id: createMsgId('usr'),
      sender: 'user',
      timestamp: getNowTimeLabel(),
      text: raw || `Analyze attached file: ${filesSnapshot.map((f) => f.name).join(', ')}`,
      attachments: filesSnapshot.map((f) => f.name),
    };

    const nextMessages = [...(activeThread.messages || []), userMsg];
    const nextTitle =
      activeThread.messages.length === 0
        ? (raw || filesSnapshot[0]?.name || 'New Milo AI Chat').slice(0, 38)
        : activeThread.title;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === currentThreadId
          ? { ...t, title: nextTitle, updatedAt: new Date().toISOString(), messages: nextMessages }
          : t
      )
    );

    if (overrideText === undefined) setInputValue('');
    setAttachedFiles([]);

    await runAssistantResponse(currentThreadId, userMsg.text, filesSnapshot, nextMessages);
  };

  const handleRegenerate = async (aiMessageId, toneModifier = null) => {
    if (isStreaming) return;
    setOpenToneMenuId(null);
    const msgs = activeThread?.messages || [];
    const idx = msgs.findIndex((m) => m.id === aiMessageId);
    if (idx <= 0) return;

    let userIdx = idx - 1;
    while (userIdx >= 0 && msgs[userIdx].sender !== 'user') userIdx -= 1;
    if (userIdx < 0) return;

    const trimmedHistory = msgs.slice(0, idx);
    await runAssistantResponse(activeThread.id, msgs[userIdx].text, [], trimmedHistory, toneModifier);
  };

  const handleSaveEditedPrompt = async (userMsgId) => {
    const trimmed = editingText.trim();
    if (!trimmed || isStreaming) return;
    const msgs = activeThread?.messages || [];
    const idx = msgs.findIndex((m) => m.id === userMsgId);
    if (idx < 0) return;

    const updatedUser = { ...msgs[idx], text: trimmed };
    const nextMessages = [...msgs.slice(0, idx), updatedUser];

    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, messages: nextMessages } : t))
    );
    setEditingMsgId(null);
    setEditingText('');

    await runAssistantResponse(activeThread.id, trimmed, [], nextMessages);
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) {
      addToast?.('Voice input is not supported in this browser. Try Chrome or Edge.', 'info');
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setIsListening(false);
    };
    recognition.onerror = () => {
      setIsListening(false);
      addToast?.('Could not capture voice input. Check microphone permission.', 'error');
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleExportThread = () => {
    if (!activeThread?.messages?.length) {
      addToast?.('Start a conversation first to export.', 'info');
      return;
    }
    const content = activeThread.messages
      .map(
        (m) =>
          `[${m.timestamp || ''}] ${m.sender === 'user' ? 'You' : `Milo (${m.modelLabel || 'Gemini AI'})`}:\n${m.text}`
      )
      .join('\n\n---\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `milo-gemini-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast?.('Milo AI transcript downloaded!', 'success');
  };

  return (
    <div
      className={`rounded-3xl border shadow-elevated overflow-hidden flex h-[calc(100vh-9.5rem)] min-h-[620px] transition-colors ${
        isDark
          ? 'bg-[#131314] border-slate-800 text-slate-100'
          : 'bg-[#f8faff] border-slate-200 text-slate-900'
      }`}
    >
      {/* Left Gemini Sidebar */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 272, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`shrink-0 border-r flex flex-col overflow-hidden ${
              isDark
                ? 'bg-[#1e1f20] border-slate-800'
                : 'bg-white/95 border-slate-200'
            }`}
          >
            <div className="p-3 border-b border-inherit space-y-2.5">
              <button
                type="button"
                onClick={handleNewChat}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/15 border-white/10 text-white'
                    : 'bg-slate-100 hover:bg-blue-50 border-slate-200 text-slate-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#4285F4]" />
                  <span>New chat</span>
                </span>
                <GeminiSparkleIcon className="w-4 h-4" />
              </button>

              {/* Gemini Gems Persona Selector */}
              <div className="space-y-1">
                <div className="px-1 text-[10px] font-bold uppercase tracking-wider opacity-50">
                  Milo Gems
                </div>
                <div className="flex flex-wrap gap-1">
                  {GEMS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setActiveGem(g.id)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                        activeGem === g.id
                          ? 'bg-gradient-to-r from-[#4285F4] to-[#9B72CB] text-white border-transparent'
                          : isDark
                            ? 'border-white/10 text-slate-300 hover:bg-white/10'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider opacity-50">
                Recent
              </div>
              {threads.map((thread) => {
                const isActive = thread.id === activeThread?.id;
                return (
                  <div
                    key={thread.id}
                    onClick={() => {
                      stopStreaming();
                      setActiveThreadId(thread.id);
                    }}
                    className={`group flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs cursor-pointer transition-all ${
                      isActive
                        ? isDark
                          ? 'bg-[#282a2c] text-white border border-blue-400/30 font-semibold'
                          : 'bg-blue-50 text-[#1a73e8] border border-blue-200 font-semibold'
                        : isDark
                          ? 'text-slate-300 hover:bg-white/5'
                          : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span className="truncate">{thread.title}</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteThread(e, thread.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:text-rose-500 transition-opacity cursor-pointer"
                      title="Delete chat"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Sidebar Context Footer */}
            <div className={`p-3 border-t text-[11px] space-y-1.5 ${isDark ? 'border-slate-800 bg-black/20' : 'border-slate-200 bg-slate-50/70'}`}>
              <div className="flex items-center gap-2 font-bold">
                {roleKey === 'student' && <GraduationCap className="w-4 h-4 text-[#4285F4]" />}
                {roleKey === 'employer' && <Briefcase className="w-4 h-4 text-purple-500" />}
                {roleKey === 'admin' && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                <span className="truncate">{currentUser?.name || 'SkillMatch User'}</span>
              </div>
              <p className="opacity-65 text-[10px]">
                {roleKey === 'student'
                  ? `${studentProfile?.skills?.length || 0} skills • ${profileStrength}% profile strength`
                  : roleKey === 'employer'
                    ? `${employerProfile?.companyName || 'Employer'} • ${jobs.length} jobs`
                    : `Admin • ${jobs.length} jobs • ${skillsCatalogue.length} skills`}
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Gemini Conversation Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Gemini Header Bar */}
        <header
          className={`px-4 py-2.5 border-b flex items-center justify-between gap-3 shrink-0 ${
            isDark ? 'border-slate-800 bg-[#131314]/95' : 'border-slate-200 bg-white/95'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-800 hover:bg-white/10 text-slate-300'
                  : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
              title={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 font-extrabold text-sm">
              <GeminiSparkleIcon className="w-4 h-4" />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: GEMINI_GRADIENT }}
              >
                Milo AI
              </span>
            </div>

            {/* Gemini Model Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setModelMenuOpen((prev) => !prev)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                }`}
              >
                <span>{selectedModel.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/15 text-[#4285F4] font-bold">
                  {selectedModel.badge}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {modelMenuOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setModelMenuOpen(false)} />
                  <div
                    className={`absolute left-0 mt-2 w-64 rounded-2xl border p-1.5 shadow-xl z-30 ${
                      isDark ? 'bg-[#1e1f20] border-slate-700' : 'bg-white border-slate-200'
                    }`}
                  >
                    {MODELS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedModelId(m.id);
                          setModelMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors cursor-pointer ${
                          m.id === selectedModelId
                            ? isDark
                              ? 'bg-blue-500/20 text-white font-bold'
                              : 'bg-blue-50 text-[#1a73e8] font-bold'
                            : isDark
                              ? 'hover:bg-white/5 text-slate-200'
                              : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span>{m.name}</span>
                        <span className="text-[10px] opacity-70">{m.badge}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mode Pills */}
            <div
              className={`hidden md:flex items-center gap-0.5 p-1 rounded-full border text-[11px] font-bold ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'
              }`}
            >
              {MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    mode === m
                      ? isDark
                        ? 'bg-[#4285F4] text-white shadow-xs'
                        : 'bg-white text-[#1a73e8] shadow-xs'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const next = !voiceOutputEnabled;
                setVoiceOutputEnabled(next);
                if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                voiceOutputEnabled
                  ? 'bg-[#4285F4] text-white border-[#4285F4]'
                  : isDark
                    ? 'border-slate-800 hover:bg-white/10 text-slate-300'
                    : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
              title={voiceOutputEnabled ? 'Mute voice replies' : 'Read AI replies aloud'}
            >
              {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleExportThread}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-800 hover:bg-white/10 text-slate-300'
                  : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
              title="Download transcript"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-800 hover:bg-white/10 text-amber-300'
                  : 'border-slate-200 hover:bg-slate-100 text-slate-700'
              }`}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Scrollable Message Thread */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
          {!activeThread?.messages?.length ? (
            /* Gemini Welcome Hero */
            <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-blue-400/35 shadow-lg flex items-center justify-center overflow-hidden">
                  <Bot3DIcon size={60} showWave={true} />
                </div>
                <GeminiSparkleIcon className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: GEMINI_GRADIENT }}
                  >
                    Hello, {firstName}
                  </span>
                </h2>
                <p className="text-sm sm:text-base opacity-65 max-w-lg mx-auto">
                  How can Milo AI help accelerate your placement &amp; career today?
                </p>
              </div>

              {/* 10 Gemini Quick-Action Cards (for students) or role prompts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 w-full text-left pt-1">
                {starterPrompts.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleSend(item.prompt)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer group ${
                      isDark
                        ? 'bg-[#1e1f20] hover:bg-[#282a2c] border-white/10'
                        : 'bg-white hover:bg-blue-50/70 border-slate-200 hover:border-blue-300 shadow-xs'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between gap-2">
                      <span>{item.title}</span>
                      <ArrowUp className="w-3.5 h-3.5 rotate-45 opacity-40 group-hover:opacity-100 text-[#4285F4] transition-opacity shrink-0" />
                    </div>
                    <p className="text-[11px] opacity-60 mt-0.5 truncate">{item.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {activeThread.messages.map((msg) => {
                const isUser = msg.sender === 'user';
                const fb = feedbackById[msg.id];
                const isThinkingOpen = Boolean(expandedThinking[msg.id]);

                if (isUser) {
                  return (
                    <div key={msg.id} className="flex justify-end group">
                      <div className="max-w-[85%] space-y-1.5 flex flex-col items-end">
                        {Array.isArray(msg.attachments) && msg.attachments.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 justify-end">
                            {msg.attachments.map((fileName) => (
                              <span
                                key={fileName}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                  isDark
                                    ? 'bg-white/10 border-white/15 text-slate-200'
                                    : 'bg-slate-100 border-slate-200 text-slate-700'
                                }`}
                              >
                                <FileText className="w-3 h-3 text-[#4285F4]" />
                                <span>{fileName}</span>
                              </span>
                            ))}
                          </div>
                        )}

                        {editingMsgId === msg.id ? (
                          <div className="w-full min-w-[280px] sm:min-w-[380px] p-3 rounded-2xl border border-blue-400 bg-white dark:bg-slate-900 text-slate-900 dark:text-white space-y-2 shadow-md">
                            <textarea
                              rows={3}
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              className="w-full bg-transparent text-sm outline-none resize-none"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingMsgId(null)}
                                className="px-3 py-1 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveEditedPrompt(msg.id)}
                                className="px-3 py-1 rounded-lg text-xs font-bold bg-[#1a73e8] text-white cursor-pointer"
                              >
                                Update
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingMsgId(msg.id);
                                setEditingText(msg.text);
                              }}
                              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-opacity cursor-pointer mt-1"
                              title="Edit prompt"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <div
                              className={`px-4 py-2.5 rounded-3xl rounded-tr-md text-sm leading-relaxed whitespace-pre-wrap shadow-xs ${
                                isDark
                                  ? 'bg-[#282a2c] text-white'
                                  : 'bg-[#e8f0fe] text-slate-900 border border-blue-200/70'
                              }`}
                            >
                              {msg.text}
                            </div>
                            <div className="w-7 h-7 rounded-full bg-[#1a73e8] text-white flex items-center justify-center shrink-0 mt-1 text-xs font-bold">
                              <User className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-[#1e1f20] border border-blue-200 dark:border-slate-700 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <GeminiSparkleIcon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] opacity-65">
                        <span className="font-bold opacity-100">Milo AI</span>
                        {msg.modelLabel && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-[#1a73e8] dark:text-blue-300 font-semibold">
                            {msg.modelLabel}
                          </span>
                        )}
                        <span>{msg.timestamp}</span>
                      </div>

                      {/* Collapsible Gemini "Show thinking" Reasoning Drawer */}
                      {Array.isArray(msg.thinkingSteps) && msg.thinkingSteps.length > 0 && (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedThinking((p) => ({ ...p, [msg.id]: !isThinkingOpen }))
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                              isDark
                                ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                                : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200/70'
                            }`}
                          >
                            <Sparkles className="w-3 h-3 text-[#4285F4]" />
                            <span>{isThinkingOpen ? 'Hide thinking' : 'Show thinking'}</span>
                            <ChevronRight
                              className={`w-3 h-3 transition-transform ${
                                isThinkingOpen ? 'rotate-90' : ''
                              }`}
                            />
                          </button>

                          {isThinkingOpen && (
                            <div
                              className={`mt-2 p-3 rounded-2xl border text-xs space-y-1 ${
                                isDark
                                  ? 'bg-[#1e1f20] border-slate-700 text-slate-300'
                                  : 'bg-slate-50 border-slate-200 text-slate-600'
                              }`}
                            >
                              {msg.thinkingSteps.map((step, i) => (
                                <div key={i} className="flex items-start gap-2">
                                  <span className="text-[#4285F4] font-bold">•</span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {msg.text ? (
                        <FormattedMarkdown text={msg.text} isDark={isDark} />
                      ) : (
                        <div className="flex items-center gap-1.5 py-2">
                          <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-bounce" />
                          <span className="w-2 h-2 rounded-full bg-[#9B72CB] animate-bounce [animation-delay:0.15s]" />
                          <span className="w-2 h-2 rounded-full bg-[#D96570] animate-bounce [animation-delay:0.3s]" />
                        </div>
                      )}

                      {/* Inline Gemini Job Match Cards */}
                      {!msg.streaming && Array.isArray(msg.matchCards) && msg.matchCards.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                          {msg.matchCards.map((card) => (
                            <div
                              key={card.id}
                              className={`p-3 rounded-2xl border space-y-1.5 ${
                                isDark
                                  ? 'bg-[#1e1f20] border-slate-700'
                                  : 'bg-white border-slate-200 shadow-xs'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-[#1a73e8] dark:text-blue-300 truncate">
                                  {card.companyName}
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 shrink-0">
                                  {card.matchPercentage}%
                                </span>
                              </div>
                              <div className="text-xs font-bold leading-snug line-clamp-1">
                                {card.title}
                              </div>
                              <div className="text-[10px] opacity-65 flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 shrink-0" />
                                <span className="truncate">{card.location}</span>
                              </div>
                              <div className="text-[11px] font-semibold text-purple-600 dark:text-purple-300">
                                {card.stipendSalary}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Direct Tab Action Link */}
                      {msg.actionLabel && msg.actionTab && onNavigateTab && (
                        <div>
                          <button
                            type="button"
                            onClick={() => onNavigateTab(msg.actionTab)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                              isDark
                                ? 'bg-blue-500/15 hover:bg-blue-500/25 text-blue-200 border-blue-400/30'
                                : 'bg-blue-50 hover:bg-blue-100 text-[#1a73e8] border-blue-200'
                            }`}
                          >
                            <span>{msg.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Message Controls + Gemini Modify Response Dropdown */}
                      {!msg.streaming && msg.text && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-slate-400 relative">
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(msg.text.replace(/\*\*/g, ''));
                                setCopiedId(msg.id);
                                window.setTimeout(() => setCopiedId(null), 1500);
                              } catch {
                                addToast?.('Unable to copy message.', 'error');
                              }
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                            title="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRegenerate(msg.id)}
                            className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                            title="Regenerate response"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>

                          {/* Gemini Modify Response Pill */}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenToneMenuId((cur) => (cur === msg.id ? null : msg.id))
                              }
                              className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold"
                              title="Modify response tone/length"
                            >
                              <SlidersHorizontal className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Modify</span>
                            </button>

                            {openToneMenuId === msg.id && (
                              <div
                                className={`absolute left-0 bottom-8 w-40 rounded-xl border p-1 shadow-xl z-30 ${
                                  isDark ? 'bg-[#1e1f20] border-slate-700' : 'bg-white border-slate-200'
                                }`}
                              >
                                {TONE_MODIFIERS.map((mod) => (
                                  <button
                                    key={mod.id}
                                    type="button"
                                    onClick={() => handleRegenerate(msg.id, mod.id)}
                                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                      isDark
                                        ? 'text-slate-200 hover:bg-white/10'
                                        : 'text-slate-700 hover:bg-blue-50'
                                    }`}
                                  >
                                    {mod.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setFeedbackById((p) => ({ ...p, [msg.id]: 'up' }))}
                            className={`p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer ${
                              fb === 'up' ? 'text-emerald-500' : ''
                            }`}
                            title="Good response"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setFeedbackById((p) => ({ ...p, [msg.id]: 'down' }))}
                            className={`p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer ${
                              fb === 'down' ? 'text-rose-500' : ''
                            }`}
                            title="Bad response"
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Follow-up Prompts */}
                      {!msg.streaming && Array.isArray(msg.followUps) && msg.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {msg.followUps.map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => handleSend(f)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                isDark
                                  ? 'bg-white/5 hover:bg-white/15 border-white/10 text-slate-200'
                                  : 'bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-slate-700 hover:text-[#1a73e8]'
                              }`}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={bottomScrollRef} />
            </div>
          )}
        </div>

        {/* Bottom Gemini Prompt Box */}
        <div className={`px-4 sm:px-8 pb-4 pt-2 shrink-0 ${isDark ? 'bg-[#131314]' : 'bg-[#f8faff]'}`}>
          <div className="max-w-3xl mx-auto relative">
            <AnimatePresence>
              {matchingCommands.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="mb-2 rounded-2xl bg-slate-900 text-slate-100 border border-slate-700 p-2 shadow-xl max-h-48 overflow-y-auto"
                >
                  <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-blue-300 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3" />
                    <span>Milo Gemini Commands</span>
                  </div>
                  {matchingCommands.map((c) => (
                    <button
                      key={c.cmd}
                      type="button"
                      onClick={() => handleSend(c.cmd)}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs cursor-pointer"
                    >
                      <span className="font-mono font-bold text-blue-300">{c.cmd}</span>
                      <span className="text-slate-300 truncate ml-3">{c.desc}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className={`rounded-3xl border shadow-sm transition-all p-2.5 ${
                isDark
                  ? 'bg-[#1e1f20] border-slate-700 focus-within:border-[#4285F4]'
                  : 'bg-white border-slate-300 focus-within:border-[#4285F4]'
              }`}
            >
              {attachedFiles.length > 0 && (
                <div className="flex flex-wrap gap-1.5 px-2 pb-2">
                  {attachedFiles.map((file, idx) => (
                    <span
                      key={`${file.name}-${idx}`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border ${
                        isDark
                          ? 'bg-white/10 border-white/15 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5 text-[#4285F4]" />
                      <span className="max-w-[180px] truncate">{file.name}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="hover:text-rose-500 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <textarea
                ref={textareaRef}
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask Milo AI... (Type / for 10 Gemini commands, or upload a resume)"
                className="w-full bg-transparent px-3 py-1.5 text-sm outline-none resize-none placeholder:opacity-50 max-h-40"
              />

              <div className="flex items-center justify-between gap-2 pt-1.5 px-1">
                <div className="flex items-center gap-1.5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt,.md,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length > 0) {
                        setAttachedFiles((prev) => [...prev, ...files]);
                      }
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      isDark
                        ? 'border-slate-700 hover:bg-white/10 text-slate-300'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                    title="Attach resume or text file"
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Upload</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleVoiceInput}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      isListening
                        ? 'bg-rose-500 text-white border-rose-500 animate-pulse'
                        : isDark
                          ? 'border-slate-700 hover:bg-white/10 text-slate-300'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                    title={isListening ? 'Stop dictation' : 'Voice input'}
                  >
                    {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{isListening ? 'Listening' : 'Mic'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden md:inline text-[11px] opacity-45">
                    Milo AI can verify against live jobs
                  </span>

                  {isStreaming ? (
                    <button
                      type="button"
                      onClick={stopStreaming}
                      className="w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                      title="Stop generating"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!inputValue.trim() && attachedFiles.length === 0}
                      onClick={() => handleSend()}
                      style={{ backgroundImage: GEMINI_GRADIENT }}
                      className="w-9 h-9 rounded-full text-white flex items-center justify-center shadow-sm transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:brightness-110"
                      title="Send message"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
