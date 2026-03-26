'use client';

import { useState, useCallback } from 'react';
import { Sparkles, ArrowLeft } from 'lucide-react';
import UploadSection from '@/components/upload/UploadSection';
import StyleSelector from '@/components/editor/StyleSelector';
import ProcessingPanel from '@/components/editor/ProcessingPanel';
import { VideoSource, EditingSettings, ProcessingStep } from '@/types';
import { simulateProgress } from '@/lib/utils';

const defaultSettings: EditingSettings = {
  style: 'shorts',
  subtitleStyle: 'bold_yellow',
  subtitleEnabled: true,
  narrationEnabled: false,
  narrationVoice: 'female_calm',
  bgmEnabled: true,
  bgmVolume: 0.3,
  autoEditPoints: true,
  targetDuration: 60,
  aspectRatio: '9:16',
  addIntro: false,
  addOutro: false,
  speedMultiplier: 1,
};

interface EditorPageProps {
  onBack: () => void;
}

export default function EditorPage({ onBack }: EditorPageProps) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnail, setThumbnail] = useState<string | undefined>();
  const [videoTitle, setVideoTitle] = useState('');
  const [settings, setSettings] = useState<EditingSettings>(defaultSettings);
  const [processingStep, setProcessingStep] = useState<ProcessingStep>('idle');
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleVideoReady = useCallback((
    source: VideoSource,
    url: string,
    thumb?: string,
    title?: string,
  ) => {
    setVideoUrl(url);
    setThumbnail(thumb);
    setVideoTitle(title || '영상');
    setVideoReady(true);
    setProcessingStep('idle');
    setProgress(0);
  }, []);

  const handleSettingsChange = useCallback((partial: Partial<EditingSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  }, []);

  const handleStartProcessing = useCallback(() => {
    setIsProcessing(true);
    setProcessingStep('uploading');
    setProgress(0);

    simulateProgress(
      processingStep,
      setProgress,
      (s) => {
        setProcessingStep(s);
        if (s === 'complete') setIsProcessing(false);
      },
    );
  }, [processingStep]);

  const handleReset = useCallback(() => {
    setVideoReady(false);
    setVideoUrl('');
    setThumbnail(undefined);
    setVideoTitle('');
    setProcessingStep('idle');
    setProgress(0);
    setIsProcessing(false);
    setSettings(defaultSettings);
  }, []);

  const isEditingDisabled = isProcessing || processingStep === 'complete';

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-brand-400" />
              AI 자동 편집기
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">
              영상을 업로드하고 스타일을 설정하면 AI가 자동으로 편집합니다
            </p>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Left: Upload + Settings */}
          <div className="space-y-6">
            {/* Step indicator */}
            <div className="flex items-center gap-3">
              {[
                { n: 1, label: '영상 선택', done: videoReady },
                { n: 2, label: '스타일 설정', done: videoReady && processingStep !== 'idle' },
                { n: 3, label: 'AI 편집', done: processingStep === 'complete' },
              ].map(({ n, label, done }, i) => (
                <div key={n} className="flex items-center gap-2">
                  {i > 0 && <div className={`w-8 h-px transition-colors ${done ? 'bg-brand-500' : 'bg-white/10'}`} />}
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    done
                      ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                      : 'bg-white/5 text-slate-400 border border-white/10'
                  }`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      done ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-500'
                    }`}>{n}</span>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Upload Section */}
            <div className={isEditingDisabled ? 'opacity-50 pointer-events-none' : ''}>
              <UploadSection onVideoReady={handleVideoReady} />
            </div>

            {/* Style Selector - only show when video is ready */}
            {videoReady && !isEditingDisabled && (
              <div>
                <h2 className="text-base font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-400" />
                  편집 설정
                </h2>
                <StyleSelector
                  settings={settings}
                  onChange={handleSettingsChange}
                />
              </div>
            )}
          </div>

          {/* Right: Processing Panel */}
          <div className="lg:sticky lg:top-24 lg:self-start space-y-4">
            {/* Quick summary */}
            {videoReady && processingStep === 'idle' && (
              <div className="card">
                <h3 className="font-semibold text-white mb-4">편집 요약</h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: '스타일', value: settings.style },
                    { label: '화면 비율', value: settings.aspectRatio },
                    { label: '목표 길이', value: `${settings.targetDuration}초` },
                    { label: '자막', value: settings.subtitleEnabled ? `켜짐 (${settings.subtitleStyle})` : '꺼짐' },
                    { label: 'AI 나레이션', value: settings.narrationEnabled ? `켜짐 (${settings.narrationVoice})` : '꺼짐' },
                    { label: 'BGM', value: settings.bgmEnabled ? `켜짐 (${Math.round(settings.bgmVolume * 100)}%)` : '꺼짐' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-slate-400">{label}</span>
                      <span className="text-white font-medium capitalize">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <button
                    onClick={handleStartProcessing}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base"
                  >
                    <Sparkles className="w-5 h-5" />
                    AI 편집 시작
                  </button>
                </div>
              </div>
            )}

            <ProcessingPanel
              isProcessing={isProcessing}
              step={processingStep}
              progress={progress}
              thumbnail={thumbnail}
              videoTitle={videoTitle}
              settings={settings}
              onStart={handleStartProcessing}
              onReset={handleReset}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
