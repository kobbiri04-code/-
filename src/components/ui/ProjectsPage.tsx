'use client';

import { useState } from 'react';
import { Film, Play, Download, Trash2, Clock, CheckCircle, Loader, Plus, Search, Filter } from 'lucide-react';
import { ProcessingStep } from '@/types';
import { formatDuration } from '@/lib/utils';

interface Project {
  id: string;
  title: string;
  style: string;
  aspectRatio: string;
  duration: number;
  status: ProcessingStep;
  progress?: number;
  createdAt: Date;
  thumbnail?: string;
}

const sampleProjects: Project[] = [
  {
    id: '1',
    title: '제주도 여행 하이라이트',
    style: 'shorts',
    aspectRatio: '9:16',
    duration: 58,
    status: 'complete',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    thumbnail: 'https://img.youtube.com/vi/tA8aZfL1K_k/hqdefault.jpg',
  },
  {
    id: '2',
    title: 'AI 자동화 프로그램 소개',
    style: 'educational',
    aspectRatio: '9:16',
    duration: 90,
    status: 'rendering',
    progress: 72,
    createdAt: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: '3',
    title: '유튜브 수익 인증 쇼츠',
    style: 'highlight',
    aspectRatio: '9:16',
    duration: 45,
    status: 'complete',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '4',
    title: '로블록스 스타일 변환 영상',
    style: 'animation',
    aspectRatio: '9:16',
    duration: 60,
    status: 'complete',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
];

const statusConfig: Record<ProcessingStep, { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  idle: { label: '대기 중', color: 'text-slate-400 bg-slate-400/10', icon: Clock },
  uploading: { label: '업로드 중', color: 'text-blue-400 bg-blue-400/10', icon: Loader },
  analyzing: { label: '분석 중', color: 'text-yellow-400 bg-yellow-400/10', icon: Loader },
  detecting_scenes: { label: '장면 감지', color: 'text-orange-400 bg-orange-400/10', icon: Loader },
  generating_subtitles: { label: '자막 생성', color: 'text-purple-400 bg-purple-400/10', icon: Loader },
  adding_narration: { label: '나레이션', color: 'text-green-400 bg-green-400/10', icon: Loader },
  applying_style: { label: '스타일 적용', color: 'text-pink-400 bg-pink-400/10', icon: Loader },
  rendering: { label: '렌더링', color: 'text-brand-400 bg-brand-400/10', icon: Loader },
  complete: { label: '완료', color: 'text-green-400 bg-green-400/10', icon: CheckCircle },
  error: { label: '오류', color: 'text-red-400 bg-red-400/10', icon: CheckCircle },
};

interface ProjectsPageProps {
  onNewProject: () => void;
}

export default function ProjectsPage({ onNewProject }: ProjectsPageProps) {
  const [projects, setProjects] = useState<Project[]>(sampleProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'complete' | 'processing'>('all');

  const filtered = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus =
      filterStatus === 'all' ||
      (filterStatus === 'complete' && p.status === 'complete') ||
      (filterStatus === 'processing' && p.status !== 'complete' && p.status !== 'idle');
    return matchSearch && matchStatus;
  });

  const handleDelete = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const timeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 60) return `${mins}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    return `${days}일 전`;
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">내 프로젝트</h1>
            <p className="text-slate-400 text-sm mt-1">편집된 영상 {projects.length}개</p>
          </div>
          <button onClick={onNewProject} className="btn-primary flex items-center gap-2 py-2.5 px-5 text-sm">
            <Plus className="w-4 h-4" />
            새 프로젝트
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="프로젝트 검색..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            {[
              { id: 'all', label: '전체' },
              { id: 'complete', label: '완료' },
              { id: 'processing', label: '처리 중' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setFilterStatus(id as typeof filterStatus)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filterStatus === id
                    ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                    : 'glass text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="card py-20 text-center">
            <Film className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 font-medium mb-2">프로젝트가 없습니다</p>
            <p className="text-slate-500 text-sm mb-6">새 프로젝트를 만들어 AI 편집을 시작하세요</p>
            <button onClick={onNewProject} className="btn-primary mx-auto flex items-center gap-2 px-6 py-2.5">
              <Plus className="w-4 h-4" />
              첫 프로젝트 만들기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((project) => {
              const statusConf = statusConfig[project.status];
              const StatusIcon = statusConf.icon;
              const isProcessing = project.status !== 'complete' && project.status !== 'idle' && project.status !== 'error';

              return (
                <div key={project.id} className="card hover:border-white/20 transition-all duration-200 group p-0 overflow-hidden">
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-dark-900 overflow-hidden">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900">
                        <Film className="w-8 h-8 text-slate-600" />
                      </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Play button */}
                    {project.status === 'complete' && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <Play className="w-6 h-6 text-white ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Progress overlay for processing */}
                    {isProcessing && (
                      <div className="absolute bottom-0 left-0 right-0 p-2">
                        <div className="progress-bar">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-purple-500 transition-all duration-300"
                            style={{ width: `${project.progress || 0}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Duration badge */}
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-md font-mono">
                      {formatDuration(project.duration)}
                    </div>

                    {/* Aspect ratio badge */}
                    <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-md">
                      {project.aspectRatio}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white truncate mb-2">{project.title}</h3>

                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${statusConf.color}`}>
                        <StatusIcon className={`w-3 h-3 ${isProcessing ? 'animate-spin' : ''}`} />
                        {statusConf.label}
                        {isProcessing && project.progress !== undefined && ` ${project.progress}%`}
                      </span>
                      <span className="text-xs text-slate-500">{timeAgo(project.createdAt)}</span>
                    </div>

                    <div className="flex gap-2">
                      {project.status === 'complete' ? (
                        <button className="flex-1 flex items-center justify-center gap-1.5 bg-brand-500/20 hover:bg-brand-500/30 text-brand-300 text-xs py-2 rounded-lg transition-colors font-medium">
                          <Download className="w-3.5 h-3.5" />
                          다운로드
                        </button>
                      ) : (
                        <div className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 text-slate-500 text-xs py-2 rounded-lg font-medium">
                          <Loader className="w-3.5 h-3.5 animate-spin" />
                          처리 중...
                        </div>
                      )}
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 hover:bg-red-500/20 hover:text-red-400 text-slate-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
