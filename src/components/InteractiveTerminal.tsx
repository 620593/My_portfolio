import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, PROJECTS_DATA, SKILL_CATEGORIES, EDUCATION_DATA, LEADERSHIP_DATA, MILESTONES_DATA } from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenLink: () => void;
}

interface CommandLog {
  id: string;
  type: 'cmd' | 'output' | 'error' | 'system';
  content: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onOpenLink,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'init-1',
      type: 'system',
      content: (
        <div className="space-y-1">
          <p className="text-[#00f0ff] font-bold">NEURAL TERMINAL OS v2.4 [PATHIVADA RANJITH KUMAR CORE]</p>
          <p className="text-[#b9cacb]/80">Type <span className="text-[#00f0ff] font-bold">help</span> to list available commands or <span className="text-[#ddb7ff] font-bold">ask &lt;question&gt;</span> to query the Neural AI Assistant.</p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const newLogs: CommandLog[] = [
      ...logs,
      { id: Date.now().toString(), type: 'cmd', content: `$ ${cmd}` },
    ];

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLogs([]);
      setInputVal('');
      return;
    }

    let responseNode: React.ReactNode = null;

    if (lower === 'help') {
      responseNode = (
        <div className="space-y-1 text-xs">
          <p className="text-[#00f0ff] font-bold mb-2">AVAILABLE SYSTEM COMMANDS:</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">whoami</span> - Display engineer bio & profile objective</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">projects</span> - List all Neural Constellation projects</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">skills</span> - Display technical core arsenal</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">education</span> - Academic history & CGPA logs</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">leadership</span> - Display leadership roles & fest activities</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">milestones</span> - Competitive benchmarks & honors</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">contact</span> - Establish signal link & contact details</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">resume</span> - Trigger curriculum vitae viewer</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">ask &lt;msg&gt;</span> - Query the AI Assistant directly</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">clear</span> - Clear terminal logs</p>
        </div>
      );
    } else if (lower === 'whoami' || lower === 'bio') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">{PERSONAL_INFO.name} :: {PERSONAL_INFO.title}</p>
          <p className="text-[#e4e1e9]">{PERSONAL_INFO.profileObjective}</p>
        </div>
      );
    } else if (lower === 'projects' || lower === 'artifacts') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">PROJECT REPOSITORY:</p>
          {PROJECTS_DATA.map((p) => (
            <div key={p.id} className="pl-3 border-l-2 border-[#00dbe9]/40 py-1">
              <span className="text-[#e4e1e9] font-bold">{p.title}</span> ({p.subtitle}) <span className="text-[#ddb7ff]">[{p.version}]</span>
              <p className="text-[#b9cacb]/80 text-[11px]">{p.description}</p>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'skills' || lower === 'core') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">TECHNICAL ARSENAL:</p>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx}>
              <p className="text-[#ddb7ff] font-semibold">{cat.category}:</p>
              <p className="text-[#b9cacb] pl-2">{cat.skills.join(' • ')}</p>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'education') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">ACADEMIC LOG:</p>
          {EDUCATION_DATA.map((e, idx) => (
            <p key={idx} className="text-[#b9cacb]">
              <span className="text-[#e4e1e9] font-bold">{e.title}</span> ({e.institution}) — <span className="text-[#00f0ff] font-bold">{e.grade}</span> [{e.period}]
            </p>
          ))}
        </div>
      );
    } else if (lower === 'leadership' || lower === 'activities') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">LEADERSHIP & ACTIVITIES:</p>
          {LEADERSHIP_DATA.map((l) => (
            <p key={l.id} className="text-[#b9cacb]">
              <span className="text-[#e4e1e9] font-bold">{l.role}</span> — <span className="text-[#00f0ff]">{l.organization}</span> [{l.period}]: {l.description}
            </p>
          ))}
        </div>
      );
    } else if (lower === 'milestones' || lower === 'achievements') {
      responseNode = (
        <div className="space-y-2 text-xs">
          <p className="text-[#00f0ff] font-bold">KEY MILESTONES:</p>
          {MILESTONES_DATA.map((m) => (
            <p key={m.id} className="text-[#b9cacb]">
              <span className="text-[#e4e1e9] font-bold">{m.title}</span>: <span className="text-[#00f0ff]">{m.badge}</span> — {m.subtitle}
            </p>
          ))}
        </div>
      );
    } else if (lower === 'contact' || lower === 'link') {
      responseNode = (
        <div className="space-y-1 text-xs">
          <p className="text-[#00f0ff] font-bold">SIGNAL LINK PROTOCOL:</p>
          <p>Phone: {PERSONAL_INFO.phone}</p>
          <p>Email: {PERSONAL_INFO.email}</p>
          <p>Location: {PERSONAL_INFO.location}</p>
          <p>GitHub: {PERSONAL_INFO.github}</p>
          <p>LinkedIn: {PERSONAL_INFO.linkedin}</p>
          <button
            onClick={onOpenLink}
            className="mt-2 text-xs text-[#00f0ff] underline cursor-pointer font-bold"
          >
            Click here to launch Signal Link Form
          </button>
        </div>
      );
    } else if (lower === 'resume') {
      onOpenResume();
      responseNode = <p className="text-[#00f0ff]">Opening Resume View...</p>;
    } else if (lower.startsWith('ask ')) {
      const question = cmd.substring(4);
      let answer = `Pathivada Ranjith Kumar specializes in multi-agent orchestration (LangGraph), RAG pipelines, FastAPI backends, and PyTorch deep learning models. Regarding "${question}", his architecture prioritizes sub-second latency and zero prompt hallucination.`;
      
      if (question.toLowerCase().includes('agent') || question.toLowerCase().includes('langgraph')) {
        answer = 'Pathivada Ranjith Kumar has built autonomous multi-agent interview preparation systems using LangGraph and stateful agentic workflows that personalize candidate roadmaps dynamically.';
      } else if (question.toLowerCase().includes('crnn') || question.toLowerCase().includes('htr')) {
        answer = 'The HTR Engine utilizes a hybrid CNN-BiLSTM deep neural network trained with Connectionist Temporal Classification (CTC) loss to transcribe handwritten text with 92%+ accuracy.';
      } else if (question.toLowerCase().includes('rag') || question.toLowerCase().includes('vector')) {
        answer = 'In RAG and vector similarity systems, Ranjith leverages FAISS indexing and ResNet feature embeddings for sub-10ms similarity search queries on large embedding datasets.';
      }

      responseNode = (
        <div className="space-y-1 text-xs p-3 bg-white/5 rounded-lg border border-[#00dbe9]/30">
          <p className="text-[#00f0ff] font-bold">🤖 NEURAL ASSISTANT RESPONSE:</p>
          <p className="text-[#e4e1e9] leading-relaxed">{answer}</p>
        </div>
      );
    } else {
      responseNode = (
        <p className="text-red-400 text-xs">
          Command not recognized: '{cmd}'. Type <span className="text-[#00f0ff] font-bold">help</span> for command reference.
        </p>
      );
    }

    newLogs.push({
      id: (Date.now() + 1).toString(),
      type: 'output',
      content: responseNode,
    });

    setLogs(newLogs);
    setInputVal('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-full max-w-3xl rounded-3xl border border-[#00dbe9]/40 flex flex-col h-[75vh] overflow-hidden shadow-2xl relative bg-[#050505]"
          >
            {/* Terminal Header Bar */}
            <div className="px-6 py-4 bg-[#131318] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="font-code text-xs text-[#00f0ff] font-bold tracking-widest uppercase">
                  NEURAL_TERMINAL :: PRK_CORE
                </span>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-white/10 text-[#b9cacb] hover:text-[#00f0ff] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            {/* Terminal Logs Output */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 font-code text-xs text-[#e4e1e9]">
              {logs.map((log) => (
                <div key={log.id} className="space-y-1">
                  {log.content}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Prompt */}
            <form onSubmit={handleCommand} className="p-4 bg-[#0d1117] border-t border-white/10 flex items-center gap-3">
              <span className="font-code text-sm text-[#00f0ff] font-bold">$</span>
              <input
                type="text"
                autoFocus
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type 'help', 'projects', 'skills', or 'ask <question>'..."
                className="flex-1 bg-transparent border-none text-[#e4e1e9] font-code text-xs focus:outline-none placeholder-[#b9cacb]/40"
              />
              <button
                type="submit"
                className="font-code text-[11px] px-4 py-1.5 rounded bg-[#00dbe9]/20 text-[#00f0ff] border border-[#00dbe9]/40 hover:bg-[#00dbe9] hover:text-[#00363a] font-bold transition-all cursor-pointer"
              >
                EXECUTE
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
