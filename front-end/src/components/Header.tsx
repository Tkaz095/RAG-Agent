import { Activity, Brain, ChevronDown, Settings } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AppView, TokenUsage } from '../App';
import { TokenUsageBar } from './TokenUsageBar';

interface HeaderProps {
  tokenUsage: TokenUsage[];
  currentView: AppView;
  onOpenComparison: () => void;
  onOpenDashboard: () => void;
  onOpenConfigureModel: () => void;
  onOpenSourceFiles: () => void;
}

export function Header({
  tokenUsage,
  currentView,
  onOpenComparison,
  onOpenDashboard,
  onOpenConfigureModel,
  onOpenSourceFiles
}: HeaderProps) {
  const [isUsageOpen, setIsUsageOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const usageDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (usageDropdownRef.current && !usageDropdownRef.current.contains(event.target as Node)) {
        setIsUsageOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalTokens = tokenUsage.reduce((sum, usage) => sum + usage.inputTokens + usage.outputTokens, 0);

  return (
    <header className="bg-card">
      <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <button
          onClick={onOpenDashboard}
          className="flex items-center gap-3 rounded-lg p-1 -m-1 hover:bg-accent/60 transition-colors text-left"
          title="Back to dashboard"
        >
          <div className="size-10 rounded-lg bg-primary flex items-center justify-center">
            <Brain className="size-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">RAG AI</h1>
            <p className="text-xs text-muted-foreground">Retrieval Augmented Generation</p>
          </div>
        </button>

        <div className="flex items-center gap-4">
          <div className="relative" ref={usageDropdownRef}>
            <button
              onClick={() => setIsUsageOpen(!isUsageOpen)}
              className="flex items-center gap-3 px-4 py-2 rounded-lg bg-accent hover:bg-accent/70 transition-colors border border-border"
            >
              <Activity className="size-4 text-primary" />
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium">Token Usage</p>
                <p className="text-xs text-muted-foreground">{totalTokens.toLocaleString()} tokens tracked</p>
              </div>
              <ChevronDown className={`size-4 transition-transform ${isUsageOpen ? 'rotate-180' : ''}`} />
            </button>

            {isUsageOpen && (
              <div className="absolute top-full mt-2 right-0 w-[380px] max-w-[90vw] z-50">
                <TokenUsageBar tokenUsage={tokenUsage} />
              </div>
            )}
          </div>

          <a
            href="https://github.com/SEAL-HACKATHON-SPRING2026/ORTT"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-primary"
            title="View source on GitHub"
          >
            <svg className="size-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>

          <div className="relative" ref={userDropdownRef}>
            <button
              onClick={() => setIsUserOpen(!isUserOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent hover:bg-accent/70 transition-colors border border-border"
            >
              <Settings className="size-5" />
              <ChevronDown className={`size-4 transition-transform ${isUserOpen ? 'rotate-180' : ''}`} />
            </button>

            {isUserOpen && (
              <div className="absolute top-full mt-2 right-0 w-56 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                <button
                  onClick={() => {
                    onOpenComparison();
                    setIsUserOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-accent transition-colors ${
                    currentView === 'comparison' ? 'bg-primary/5 border-l-2 border-primary' : ''
                  }`}
                >
                  <p className="text-sm font-medium">AI Comparison</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Open AI Model Comparison page</p>
                </button>
                <button
                  onClick={() => {
                    onOpenConfigureModel();
                    setIsUserOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-accent transition-colors ${
                    currentView === 'configure-model' ? 'bg-primary/5 border-l-2 border-primary' : ''
                  }`}
                >
                  <p className="text-sm font-medium">Configure Model</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Change the three-agent setup</p>
                </button>
                <button
                  onClick={() => {
                    onOpenSourceFiles();
                    setIsUserOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-accent transition-colors ${
                    currentView === 'source-files' ? 'bg-primary/5 border-l-2 border-primary' : ''
                  }`}
                >
                  <p className="text-sm font-medium">Source Files</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Manage baseline and custom source files</p>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
