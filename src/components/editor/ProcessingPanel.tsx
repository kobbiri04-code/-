'use client';

import { useEffect, useState, useRef } from 'react';
import { Loader, CheckCircle, AlertCircle, Play, Download, Share2, RefreshCw, Sparkles, Zap, Clock, Film } from 'lucide-react';
import { ProcessingStep, EditingSettings } from '@/types';
import { processingStepLabels, formatDuration } from '@/lib/utils';

interface ProcessingPanelProps {
  isProcessing: boolean;
  step: ProcessingStep;
  progress: number;
  thumbnail?: string;
  videoTitle: string;
  settings: EditingSettings;
  onStart: () => void;
  onReset: () => void;
}

const stepIcons: Record<ProcessingStep, React.ReactNode> = {
  idle: <Sparkles className="w-5 h-5" />,
  uploading: <Loader className="w-5 h-5 animate-spin" />,
  analyzing: <Loader className="w-5 h-5 animate-spin" />,
  detecting_scenes: <Loader className="w-5 h-5 animate-spin" />,
  generating_subtitles: <Loader className="w-5 h-5 animate-spin" />,
  adding_narration: <Loader className="w-5 h-5 animate-spin" />,
  applying_style: <Loader className="w-5 h-5 animate-spin" />,
  rendering: <Loader className="w-5 h-5 animate-spin" />,
  complete: <CheckCircle className="w-5 h-5" />,
  error: <AlertCircle className="w-5 h-5" />,
};

const processingSteps: ProcessingStep[] = [
  'uploading',
  'analyzing',
  'detecting_scenes',
  'generating_subtitles',
  'adding_narration',
  'applying_style',
  'rendering',
  'complete',
];

export default function ProcessingPanel({
  isProcessing,
  step,
  progress,
  thumbnail,
  videoTitle,
  settings,
  onStart,
  onReset,
}: ProcessingPanelProps) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logsRef = useRef<HTMLDivElement>(null);

  const currentStepIndex = processingSteps.indexOf(step);

  useEffect(() => {
    if (!isProcessing) {
      setElapsedTime(0);
      return;
    }
    const timer = setInterval(() => setElapsedTime(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, [isProcessing]);

  useEffect(() => {
    const logMessages: Record<ProcessingStep, string> = {
      idle: '',
      uploading: '📤 영상 업로드 시작...',
      analyzing: '🤖 AI가 영상을 분석하고 있습니다...',
      detecting_scenes: '🎬 장면 전환 포인트를 감지합니다...',
      generating_subtitles: '💬 음성을 인식하여 자막을 생성합니다...',
      adding_narration: '🎙️ AI 성우가 나레이션을 녹음합니다...',
      applying_style: '✨ 선택한 스타일을 적용합니다...',
      rendering: '⚡ 최종 영상을 렌더링합니다...',
      complete: '🎉 모든 처리가 완료되었습니다!',
      error: '❌ 오류가 발생했습니다.',
    };
    if (logMessages[step]) {
      setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logMessages[step]}`]);
    }
  }, [step]);

  useEffect(() => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="space-y-4">
      {/* Video Info Card */}
      {thumbnail && (
        <div className="card flex items-center gap-4">
          <img
            src={thumbnail}
            alt="썸네일"
            className="w-24 h-16 object-cover rounded-xl flex-shrink-0"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <div className="min-w-0 flex-1">
            <p className="text-white font-semibold text-sm truncate">{videoTitle}</p>
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="text-xs bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded-full">
                {settings.style}
              </span>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
                {settings.aspectRatio}
              </span>
              <span className="text-xs bg-dark-700 text-slate-400 px-2 py-0.5 rounded-full">
                {settings.targetDuration}초
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Processing Status */}
      {step !== 'idle' && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                step === 'complete' ? 'bg-green-500/20 text-green-400' :
                step === 'error' ? 'bg-red-500/20 text-red-400' :
                'bg-brand-500/20 text-brand-400'
              }`}>
                {stepIcons[step]}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{processingStepLabels[step]}</p>
                {isProcessing && step !== 'complete' && (
                  <p className="text-xs text-slate-400">경과 시간: {formatDuration(elapsedTime)}</p>
                )}
              </div>
            </div>
            <span className={`text-sm font-bold font-mono ${
              step === 'complete' ? 'text-green-400' :
              step === 'error' ? 'text-red-400' :
              'text-brand-400'
            }`}>
              {Math.round(progress)}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="progress-bar mb-4">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                step === 'complete'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : step === 'error'
                  ? 'bg-gradient-to-r from-red-500 to-rose-500'
                  : 'bg-gradient-to-r from-brand-500 to-purple-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step indicators */}
          <div className="grid grid-cols-4 gap-1 mb-4">
            {processingSteps.slice(0, -1).map((s, i) => {
              const isDone = currentStepIndex > i;
              const isCurrent = currentStepIndex === i;
              return (
                <div key={s} className={`h-1 rounded-full transition-all duration-300 ${
                  isDone ? 'bg-brand-500' :
                  isCurrent ? 'bg-brand-500/50 animate-pulse' :
                  'bg-dark-700'
                }`} />
              );
            })}
          </div>

          {/* Processing logs */}
          {logs.length > 0 && (
            <div
              ref={logsRef}
              className="bg-dark-900 rounded-xl p-3 max-h-32 overflow-y-auto space-y-1"
            >
              {logs.map((log, i) => (
                <p key={i} className="text-xs font-mono text-slate-400">{log}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Complete state */}
      {step === 'complete' && (
        <div className="card">
          <div className="text-center py-4 mb-6">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">편집 완료!</h3>
            <p className="text-sm text-slate-400">AI가 자동으로 편집을 완료했습니다</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: '처리 시간', value: formatDuration(elapsedTime), icon: Clock },
              { label: '영상 길이', value: `${settings.targetDuration}초`, icon: Film },
              { label: '자막 수', value: '24개', icon: Sparkles },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-dark-900 rounded-xl p-3 text-center">
                <Icon className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{value}</p>
                <p className="text-xs text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          {/* Video preview placeholder */}
          <div className="bg-dark-900 rounded-xl aspect-video flex flex-col items-center justify-center mb-6 border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-purple-500/5" />
            {thumbnail && (
              <img src={thumbnail} alt="preview" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            )}
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-3 mx-auto backdrop-blur-sm">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <p className="text-sm text-white font-medium">편집된 영상 미리보기</p>
              <p className="text-xs text-slate-400 mt-1">클릭하여 재생</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-primary flex items-center justify-center gap-2 py-3">
              <Download className="w-4 h-4" />
              다운로드
            </button>
            <button className="btn-secondary flex items-center justify-center gap-2 py-3">
              <Share2 className="w-4 h-4" />
              공유하기
            </button>
          </div>
        </div>
      )}

      {/* Start button */}
      {step === 'idle' && (
        <div className="card text-center py-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center border border-brand-500/20">
            <Zap className="w-10 h-10 text-brand-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">AI 자동 편집 시작</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-xs mx-auto">
            설정이 완료되었습니다. AI가 영상을 분석하고 자동으로 편집합니다.
          </p>
          <button className="btn-primary mx-auto flex items-center gap-2 w-full max-w-xs justify-center py-4 text-base">
            <Sparkles className="w-5 h-5" />
            AI 편집 시작하기
          </button>
          <p className="text-xs text-slate-500 mt-3">예상 처리 시간: 2~5분</p>
        </div>
      )}

      {/* Start processing button when ready */}
      {step !== 'idle' && step !== 'complete' && step !== 'error' && !isProcessing && (
        <button onClick={onStart} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
          <Sparkles className="w-4 h-4" />
          편집 시작
        </button>
      )}

      {step === 'complete' || step === 'error' ? (
        <button onClick={onReset} className="btn-secondary w-full flex items-center justify-center gap-2 py-3">
          <RefreshCw className="w-4 h-4" />
          새 영상 편집하기
        </button>
      ) : null}
    </div>
  );
}
