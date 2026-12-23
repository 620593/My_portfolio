import React, { useState, useRef, useEffect } from 'react';
import { Modal } from './Modal';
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
          <p className="text-[#c4cde2]">Type <span className="text-[#00f0ff] font-bold">help</span> to list available commands or <span className="text-[#ddb7ff] font-bold">ask &lt;question&gt;</span> to search project summaries.</p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ block: 'nearest' });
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
        <div className="space-y-1 text-sm">
          <p className="text-[#00f0ff] font-bold mb-2">AVAILABLE SYSTEM COMMANDS:</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">whoami</span> - Display engineer bio & profile objective</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">projects</span> - List all Neural Constellation projects</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">skills</span> - Display technical core arsenal</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">education</span> - Academic history & CGPA logs</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">leadership</span> - Display leadership roles & fest activities</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">milestones</span> - Competitive benchmarks & honors</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">contact</span> - Show contact details</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">resume</span> - Trigger curriculum vitae viewer</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">ask &lt;msg&gt;</span> - Search project summaries</p>
          <p><span className="text-[#ddb7ff] font-bold inline-block w-28">clear</span> - Clear terminal logs</p>
        </div>
      );
    } else if (lower === 'whoami' || lower === 'bio') {
      responseNode = (
        <div className="space-y-2 text-sm">
          <p className="text-[#00f0ff] font-bold">{PERSONAL_INFO.name} :: {PERSONAL_INFO.title}</p>
          <p className="text-[#e4e1e9]">{PERSONAL_INFO.profileObjective}</p>
        </div>
      );
    } else if (lower === 'projects' || lower === 'artifacts') {
      responseNode = (
        <div className="space-y-2 text-sm">
          <p className="text-[#00f0ff] font-bold">PROJECT REPOSITORY:</p>
          {PROJECTS_DATA.map((p) => (
            <div key={p.id} className="pl-3 border-l-2 border-[#00dbe9]/40 py-1">
              <span className="text-[#e4e1e9] font-bold">{p.title}</span> ({p.subtitle})
              <p className="text-[#c4cde2] text-sm">{p.description}</p>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'skills' || lower === 'core') {
      responseNode = (
        <div className="space-y-2 text-sm">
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
        <div className="space-y-2 text-sm">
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
        <div className="space-y-2 text-sm">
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
        <div className="space-y-2 text-sm">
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
        <div className="space-y-1 text-sm">
          <p className="text-[#00f0ff] font-bold">CONTACT</p>
          <p>Phone: {PERSONAL_INFO.phone}</p>
          <p>Email: {PERSONAL_INFO.email}</p>
          <p>Location: {PERSONAL_INFO.location}</p>
          <p>GitHub: {PERSONAL_INFO.github}</p>
          <p>LinkedIn: {PERSONAL_INFO.linkedin}</p>
          <button
            onClick={onOpenLink}
            className="mt-2 text-sm text-[#00f0ff] underline cursor-pointer font-bold"
          >
            Open contact options
          </button>
        </div>
      );
    } else if (lower === 'resume') {
      onOpenResume();
      responseNode = <p className="text-[#00f0ff]">Opening Resume View...</p>;
    } else if (lower.startsWith('ask ')) {
      const words = lower.slice(4).split(/\W+/).filter(word => word.length > 2);
      const project = PROJECTS_DATA.find(p =>
        words.some(word => [p.id, p.title, ...p.tags].join(' ').toLowerCase().includes(word))
      );
      responseNode = project
        ? <p>{project.title} — {project.approach} {project.outcome}</p>
        : <p>Try a project name or technology, such as “ask HTR” or “ask LangGraph”.</p>;
    } else {
      responseNode = (
        <p className="text-rose-300 text-sm">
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

  if (!isOpen) return null;
  return (
    <Modal title="Neural terminal" onClose={onClose} className="terminal">
      <div className="modal-body font-code" role="log" aria-label="Command history" tabIndex={0}>
        {logs.map(log => <div key={log.id}>{log.content}</div>)}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleCommand}>
        <span aria-hidden="true">$</span>
        <input data-initial-focus aria-label="Command" value={inputVal}
          onChange={e => setInputVal(e.target.value)} placeholder="Type help" />
        <button className="btn primary">Run</button>
      </form>
    </Modal>
  );
};
