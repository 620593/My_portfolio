import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'source'>('overview');

  // Mock code snippets for each project
  const getCodeSnippet = (id: string) => {
    switch (id) {
      case 'ai-interview-prep':
        return `// LangGraph Multi-Agent Workflow Execution
import { StateGraph, END } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";

interface AgentState {
  candidateProfile: string;
  codingPrompt: string;
  executionLogs: string[];
  feedbackScore: number;
}

const workflow = new StateGraph<AgentState>({
  channels: { candidateProfile: null, codingPrompt: null, executionLogs: null, feedbackScore: null }
});

workflow.addNode("evaluator", async (state) => {
  const llm = new ChatOpenAI({ modelName: "gpt-4o", temperature: 0.2 });
  const res = await llm.invoke(\`Assess response for \${state.candidateProfile}\`);
  return { feedbackScore: 94 };
});

workflow.setEntryPoint("evaluator");
workflow.addEdge("evaluator", END);
export const interviewGraph = workflow.compile();`;

      case 'htr-engine':
        return `# CRNN Handwritten Text Recognition Architecture
import torch
import torch.nn as nn

class HTRNet(nn.Module):
    def __init__(self, num_classes):
        super(HTRNet, self).__init__()
        self.cnn = nn.Sequential(
            nn.Conv2d(1, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(True),
            nn.MaxPool2d(2, 2),
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(True),
            nn.MaxPool2d((2, 2), (2, 1))
        )
        self.rnn = nn.LSTM(128, 256, bidirectional=True, batch_first=True)
        self.fc = nn.Linear(512, num_classes)

    def forward(self, x):
        features = self.cnn(x)
        features = features.squeeze(2).permute(0, 2, 1) # [B, W, C]
        recurrent, _ = self.rnn(features)
        return self.fc(recurrent)`;

      case 'triguard-ai':
        return `// Groq LPU + Whisper Audio Triage Pipeline
import { Groq } from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function processTriageAudio(audioBuffer: Buffer) {
  const transcription = await groq.audio.transcriptions.create({
    file: audioBuffer,
    model: "whisper-large-v3",
    language: "en"
  });

  const clinicalAssessment = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are a clinical emergency triage assistant." },
      { role: "user", content: transcription.text }
    ]
  });

  return clinicalAssessment.choices[0].message.content;
}`;

      case 'cbir-studio':
      default:
        return `# FAISS Vector Similarity Search Indexing
import faiss
import numpy as np

class CBIRIndex:
    def __init__(self, dim=2048):
        self.dim = dim
        self.quantizer = faiss.IndexFlatL2(dim)
        self.index = faiss.IndexHNSWFlat(dim, 32)

    def build_index(self, embeddings: np.ndarray):
        print(f"Indexing {len(embeddings)} image vectors into FAISS HNSW graph...")
        self.index.add(embeddings.astype(np.float32))

    def search_similar(self, query_vec: np.ndarray, top_k=10):
        distances, indices = self.index.search(query_vec.astype(np.float32), top_k)
        return distances[0], indices[0]`;
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#00dbe9]/40 flex flex-col overflow-hidden shadow-2xl relative"
          >
            {/* Modal Header */}
            <div className="p-6 md:p-8 border-b border-white/10 flex justify-between items-center bg-[#131318]/90">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00dbe9]/10 text-[#00f0ff] flex items-center justify-center border border-[#00dbe9]/20">
                    <span className="material-symbols-outlined text-xl">{project.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#e4e1e9]">
                      {project.title}
                    </h3>
                    <p className="font-code text-xs text-[#00dbe9]">{project.subtitle} • {project.version}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full border border-white/10 text-[#b9cacb] hover:text-[#00f0ff] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-white/10 bg-black/40 px-6 font-code text-xs">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 border-b-2 font-bold transition-all cursor-pointer ${
                  activeTab === 'overview'
                    ? 'border-[#00dbe9] text-[#00f0ff] bg-white/5'
                    : 'border-transparent text-[#b9cacb] hover:text-[#e4e1e9]'
                }`}
              >
                OVERVIEW & METRICS
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-6 py-3 border-b-2 font-bold transition-all cursor-pointer ${
                  activeTab === 'architecture'
                    ? 'border-[#00dbe9] text-[#00f0ff] bg-white/5'
                    : 'border-transparent text-[#b9cacb] hover:text-[#e4e1e9]'
                }`}
              >
                ARCHITECTURE SPEC
              </button>
              <button
                onClick={() => setActiveTab('source')}
                className={`px-6 py-3 border-b-2 font-bold transition-all cursor-pointer ${
                  activeTab === 'source'
                    ? 'border-[#00dbe9] text-[#00f0ff] bg-white/5'
                    : 'border-transparent text-[#b9cacb] hover:text-[#e4e1e9]'
                }`}
              >
                SOURCE CODE PREVIEW
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 font-body text-sm text-[#b9cacb]">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {project.image && (
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover filter brightness-95 contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-80" />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#00f0ff]/30 flex items-center gap-2 font-code text-[10px] text-[#00f0ff] font-bold">
                        <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
                        3D / WebGL Architecture Render
                      </div>
                    </div>
                  )}

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <h4 className="font-code text-xs text-[#00f0ff] uppercase tracking-widest font-bold">
                      PROJECT PURPOSE
                    </h4>
                    <p className="text-sm text-[#e4e1e9] leading-relaxed">
                      {project.description}
                    </p>
                    {project.fullDetails && (
                      <p className="text-xs text-[#b9cacb] leading-relaxed pt-2 border-t border-white/5">
                        {project.fullDetails}
                      </p>
                    )}
                  </div>

                  {project.metrics && (
                    <div className="p-4 rounded-xl bg-[#00dbe9]/10 border border-[#00dbe9]/30 flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#00f0ff] text-2xl">
                        analytics
                      </span>
                      <div>
                        <span className="font-code text-xs text-[#00f0ff] font-bold block">
                          PERFORMANCE BENCHMARK
                        </span>
                        <span className="text-xs text-[#e4e1e9]">{project.metrics}</span>
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="font-code text-xs text-[#00dbe9] uppercase tracking-widest font-bold mb-3">
                      TECHNICAL STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 bg-white/5 text-[#e4e1e9] text-xs font-code rounded-lg border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-[#050505] border border-white/10 font-code text-xs text-[#00f0ff] space-y-3">
                    <p className="text-[#ddb7ff]">SYSTEM TOPOLOGY :: {project.title.toUpperCase()}</p>
                    <div className="p-4 bg-black/60 rounded-xl border border-white/5 space-y-2 text-[#b9cacb]">
                      <p>┌── [User Interface / API Client]</p>
                      <p>│   └── HTTP / WebSockets Payload</p>
                      <p>├── [Inference & Model Gateway]</p>
                      <p>│   ├── Multi-agent Router (State Engine)</p>
                      <p>│   └── Context Management & Embedding Vectors</p>
                      <p>└── [Storage & Compute Core]</p>
                      <p>    └── Vector Index (FAISS / Pinecone) + PyTorch CUDA</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'source' && (
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#050505]">
                  {/* Terminal Titlebar */}
                  <div className="px-4 py-2 bg-black/80 border-b border-white/10 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <span className="font-code text-[11px] text-[#b9cacb]/60">
                      {project.id}.ts
                    </span>
                  </div>
                  <pre className="p-4 font-code text-xs text-[#00f0ff] overflow-x-auto leading-relaxed">
                    <code>{getCodeSnippet(project.id)}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 bg-[#131318]/90 flex justify-between items-center gap-4 flex-wrap">
              <div className="flex items-center gap-4 flex-wrap">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-code text-xs text-[#00f0ff] hover:underline flex items-center gap-1.5 font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">code</span>
                    VIEW REPOSITORY ON GITHUB
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-code text-xs text-[#00f0ff] hover:underline flex items-center gap-1.5 font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">launch</span>
                    LAUNCH LIVE DEMO
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="font-code text-xs px-6 py-2.5 rounded-full bg-white/10 text-[#e4e1e9] hover:bg-white/20 transition-colors font-bold cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
