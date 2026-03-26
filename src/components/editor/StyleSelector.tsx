'use client';

import { EditingStyle, SubtitleStyle, NarrationVoice, EditingSettings } from '@/types';
import { editingStyleInfo, subtitleStyleInfo, narrationVoiceInfo } from '@/lib/utils';
import { Type, Mic, Music, Scissors, Layout, Zap } from 'lucide-react';

interface StyleSelectorProps {
  settings: EditingSettings;
  onChange: (settings: Partial<EditingSettings>) => void;
}

export default function StyleSelector({ settings, onChange }: StyleSelectorProps) {
  return (
    <div className="space-y-6">
      {/* Editing Style */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Scissors className="w-4 h-4 text-purple-400" />
          </div>
          <h3 className="font-semibold text-white">편집 스타일</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {(Object.keys(editingStyleInfo) as EditingStyle[]).map((style) => {
            const info = editingStyleInfo[style];
            const isSelected = settings.style === style;
            return (
              <button
                key={style}
                onClick={() => onChange({ style })}
                className={`relative p-4 rounded-xl border transition-all duration-200 text-left ${
                  isSelected
                    ? 'border-brand-500/60 bg-brand-500/15 shadow-lg shadow-brand-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-white" />
                  </div>
                )}
                <span className="text-2xl mb-2 block">{info.emoji}</span>
                <p className="text-sm font-semibold text-white mb-1">{info.label}</p>
                <p className="text-xs text-slate-400 leading-tight">{info.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <Layout className="w-4 h-4 text-blue-400" />
          </div>
          <h3 className="font-semibold text-white">화면 비율</h3>
        </div>
        <div className="flex gap-3">
          {([
            { value: '9:16', label: '쇼츠\n9:16', shape: 'w-8 h-14' },
            { value: '16:9', label: '와이드\n16:9', shape: 'w-14 h-8' },
            { value: '1:1', label: '정사각\n1:1', shape: 'w-10 h-10' },
          ] as const).map(({ value, label, shape }) => (
            <button
              key={value}
              onClick={() => onChange({ aspectRatio: value })}
              className={`flex-1 p-4 rounded-xl border transition-all duration-200 flex flex-col items-center gap-3 ${
                settings.aspectRatio === value
                  ? 'border-brand-500/60 bg-brand-500/15'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className={`${shape} rounded border-2 ${settings.aspectRatio === value ? 'border-brand-400' : 'border-slate-500'} flex items-center justify-center`}>
                <div className={`w-2/3 h-2/3 rounded-sm bg-gradient-to-br ${settings.aspectRatio === value ? 'from-brand-500/40 to-purple-500/40' : 'from-white/5 to-white/10'}`} />
              </div>
              <p className="text-xs text-center whitespace-pre-line font-medium text-slate-300">{label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Subtitle Settings */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
              <Type className="w-4 h-4 text-yellow-400" />
            </div>
            <h3 className="font-semibold text-white">자막</h3>
          </div>
          <Toggle
            checked={settings.subtitleEnabled}
            onChange={(v) => onChange({ subtitleEnabled: v })}
          />
        </div>

        {settings.subtitleEnabled && (
          <div className="space-y-3 mt-2">
            <p className="text-xs text-slate-400">자막 스타일 선택</p>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(Object.keys(subtitleStyleInfo) as SubtitleStyle[]).map((style) => {
                const info = subtitleStyleInfo[style];
                const isSelected = settings.subtitleStyle === style;
                return (
                  <button
                    key={style}
                    onClick={() => onChange({ subtitleStyle: style })}
                    className={`p-3 rounded-xl border transition-all duration-200 flex flex-col items-center gap-2 ${
                      isSelected
                        ? 'border-yellow-500/60 bg-yellow-500/15'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className={`text-sm font-bold ${
                      style === 'bold_yellow' ? 'text-yellow-400' :
                      style === 'neon' ? 'text-cyan-400' :
                      style === 'karaoke' ? 'text-pink-400' :
                      'text-white'
                    }`} style={
                      style === 'neon' ? { textShadow: '0 0 10px rgba(34,211,238,0.8)' } :
                      style === 'caption' ? { background: 'rgba(0,0,0,0.7)', padding: '1px 4px', borderRadius: '3px' } : {}
                    }>
                      {info.preview}
                    </div>
                    <p className="text-[10px] text-center text-slate-400 leading-tight">{info.label}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Narration Settings */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Mic className="w-4 h-4 text-green-400" />
            </div>
            <h3 className="font-semibold text-white">AI 나레이션</h3>
          </div>
          <Toggle
            checked={settings.narrationEnabled}
            onChange={(v) => onChange({ narrationEnabled: v })}
          />
        </div>

        {settings.narrationEnabled && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {(Object.keys(narrationVoiceInfo) as NarrationVoice[]).map((voice) => {
              const info = narrationVoiceInfo[voice];
              const isSelected = settings.narrationVoice === voice;
              return (
                <button
                  key={voice}
                  onClick={() => onChange({ narrationVoice: voice })}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? 'border-green-500/60 bg-green-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <span className="text-xl">{info.emoji}</span>
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">{info.label}</p>
                    <p className="text-xs text-slate-400">{info.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* BGM */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <Music className="w-4 h-4 text-pink-400" />
            </div>
            <h3 className="font-semibold text-white">배경 음악 (BGM)</h3>
          </div>
          <Toggle
            checked={settings.bgmEnabled}
            onChange={(v) => onChange({ bgmEnabled: v })}
          />
        </div>

        {settings.bgmEnabled && (
          <div className="mt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-slate-400">볼륨</label>
              <span className="text-xs text-slate-300 font-mono">{Math.round(settings.bgmVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.bgmVolume}
              onChange={(e) => onChange({ bgmVolume: parseFloat(e.target.value) })}
              className="w-full accent-pink-500"
            />
          </div>
        )}
      </div>

      {/* Target Duration */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Scissors className="w-4 h-4 text-orange-400" />
            </div>
            <h3 className="font-semibold text-white">목표 길이</h3>
          </div>
          <span className="text-sm text-slate-300 font-mono bg-dark-800 px-3 py-1 rounded-lg">
            {settings.targetDuration}초
          </span>
        </div>
        <input
          type="range"
          min="15"
          max="180"
          step="15"
          value={settings.targetDuration}
          onChange={(e) => onChange({ targetDuration: parseInt(e.target.value) })}
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>15초</span>
          <span>60초</span>
          <span>3분</span>
        </div>
      </div>

      {/* Extra options */}
      <div className="card">
        <h3 className="font-semibold text-white mb-4">추가 옵션</h3>
        <div className="space-y-3">
          {[
            { key: 'autoEditPoints' as const, label: 'AI 자동 편집점 감지', desc: '영상에서 최적의 컷 지점을 AI가 자동으로 찾습니다' },
            { key: 'addIntro' as const, label: '인트로 추가', desc: '1~3초 인트로 애니메이션 자동 생성' },
            { key: 'addOutro' as const, label: '아웃트로 추가', desc: '구독/좋아요 아웃트로 자동 추가' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
              <div>
                <p className="text-sm font-medium text-white">{label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
              </div>
              <Toggle
                checked={settings[key] as boolean}
                onChange={(v) => onChange({ [key]: v })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-all duration-200 flex-shrink-0 ${
        checked ? 'bg-gradient-to-r from-brand-500 to-purple-500' : 'bg-dark-700'
      }`}
    >
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
        checked ? 'translate-x-5' : 'translate-x-0.5'
      }`} />
    </button>
  );
}
