'use client';

import { useState } from 'react';
import Header from '@/components/ui/Header';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import HomePage from '@/components/ui/HomePage';
import EditorPage from '@/components/editor/EditorPage';
import ProjectsPage from '@/components/ui/ProjectsPage';

type Tab = 'home' | 'editor' | 'projects';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  return (
    <div className="min-h-screen bg-dark-950 relative">
      <AnimatedBackground />
      <Header activeTab={activeTab} onTabChange={(t) => setActiveTab(t as Tab)} />

      <main className="relative z-10">
        {activeTab === 'home' && (
          <HomePage onGetStarted={() => setActiveTab('editor')} />
        )}
        {activeTab === 'editor' && (
          <EditorPage onBack={() => setActiveTab('home')} />
        )}
        {activeTab === 'projects' && (
          <ProjectsPage onNewProject={() => setActiveTab('editor')} />
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm text-slate-500">
            © 2025 AutoEdit AI · GPT-4 Vision + Whisper AI 기반 유튜브 자동 편집 플랫폼
          </p>
          <p className="text-xs text-slate-600 mt-1">
            영상 편집의 미래를 경험하세요
          </p>
        </div>
      </footer>
    </div>
  );
}
