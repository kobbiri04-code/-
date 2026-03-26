'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, Link, Film, CheckCircle, AlertCircle, Loader, X, Youtube } from 'lucide-react';
import { extractYouTubeId, getYouTubeThumbnail, formatFileSize } from '@/lib/utils';
import { VideoSource } from '@/types';

interface UploadSectionProps {
  onVideoReady: (source: VideoSource, url: string, thumbnail?: string, title?: string) => void;
}

export default function UploadSection({ onVideoReady }: UploadSectionProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'youtube'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [youtubeError, setYoutubeError] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [youtubePreview, setYoutubePreview] = useState<{ id: string; thumbnail: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      onVideoReady('upload', url, undefined, file.name.replace(/\.[^/.]+$/, ''));
    }
  }, [onVideoReady]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      onVideoReady('upload', url, undefined, file.name.replace(/\.[^/.]+$/, ''));
    }
  }, [onVideoReady]);

  const handleYouTubeSubmit = useCallback(() => {
    setYoutubeError('');
    const id = extractYouTubeId(youtubeUrl);
    if (!id) {
      setYoutubeError('올바른 YouTube URL을 입력해주세요.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const thumbnail = getYouTubeThumbnail(id);
      setYoutubePreview({ id, thumbnail });
      setIsLoading(false);
      onVideoReady('youtube', youtubeUrl, thumbnail, `YouTube 영상 (${id})`);
    }, 1000);
  }, [youtubeUrl, onVideoReady]);

  const handleClear = useCallback(() => {
    setUploadedFile(null);
    setYoutubePreview(null);
    setYoutubeUrl('');
    setYoutubeError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center border border-brand-500/30">
          <Film className="w-5 h-5 text-brand-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">영상 불러오기</h2>
          <p className="text-sm text-slate-400">영상을 업로드하거나 YouTube 링크를 입력하세요</p>
        </div>
      </div>

      {/* Tab selector */}
      <div className="flex gap-2 mb-6 bg-dark-900 rounded-xl p-1">
        {[
          { id: 'upload' as const, label: '파일 업로드', icon: Upload },
          { id: 'youtube' as const, label: 'YouTube 링크', icon: Youtube },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setActiveTab(id); handleClear(); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === id
                ? 'bg-gradient-to-r from-brand-500 to-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div>
          {!uploadedFile ? (
            <div
              className={`drop-zone relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
                isDragging
                  ? 'border-brand-500 bg-brand-500/10 scale-[1.01]'
                  : 'border-white/10 hover:border-brand-500/50 hover:bg-white/5'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileSelect}
              />
              <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isDragging
                  ? 'bg-brand-500/30 scale-110'
                  : 'bg-white/5'
              }`}>
                <Upload className={`w-9 h-9 transition-colors duration-300 ${isDragging ? 'text-brand-400' : 'text-slate-500'}`} />
              </div>
              <p className="text-white font-semibold mb-1 text-lg">
                {isDragging ? '여기에 드롭하세요!' : '영상 파일을 드래그하거나 클릭하세요'}
              </p>
              <p className="text-slate-400 text-sm mb-4">MP4, MOV, AVI, MKV 지원 · 최대 2GB</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['MP4', 'MOV', 'AVI', 'MKV', 'WEBM'].map(fmt => (
                  <span key={fmt} className="text-xs bg-white/5 text-slate-400 px-3 py-1 rounded-full border border-white/10">
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold truncate">{uploadedFile.name}</p>
                <p className="text-sm text-slate-400">{formatFileSize(uploadedFile.size)} · {uploadedFile.type}</p>
              </div>
              <button onClick={handleClear} className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* YouTube Tab */}
      {activeTab === 'youtube' && (
        <div>
          {!youtubePreview ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">YouTube URL</label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400" />
                    <input
                      type="text"
                      value={youtubeUrl}
                      onChange={(e) => { setYoutubeUrl(e.target.value); setYoutubeError(''); }}
                      onKeyDown={(e) => e.key === 'Enter' && handleYouTubeSubmit()}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="input-field pl-10"
                    />
                  </div>
                  <button
                    onClick={handleYouTubeSubmit}
                    disabled={!youtubeUrl || isLoading}
                    className="btn-primary px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                  >
                    {isLoading ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Link className="w-4 h-4" />
                    )}
                    불러오기
                  </button>
                </div>
                {youtubeError && (
                  <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {youtubeError}
                  </div>
                )}
              </div>

              {/* Example */}
              <div className="bg-dark-900 rounded-xl p-4">
                <p className="text-xs text-slate-500 mb-2">예시 URL 형식</p>
                <div className="space-y-1">
                  {[
                    'https://www.youtube.com/watch?v=VIDEO_ID',
                    'https://youtu.be/VIDEO_ID',
                    'https://www.youtube.com/shorts/VIDEO_ID',
                  ].map((url) => (
                    <p key={url} className="text-xs font-mono text-slate-400 bg-dark-800 px-3 py-1.5 rounded-lg">
                      {url}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <img
                  src={youtubePreview.thumbnail}
                  alt="YouTube thumbnail"
                  className="w-32 h-20 object-cover rounded-xl flex-shrink-0"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${youtubePreview.id}/hqdefault.jpg`;
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <p className="text-white font-semibold text-sm">YouTube 영상 로드 완료</p>
                  </div>
                  <p className="text-xs font-mono text-slate-400 truncate">{youtubeUrl}</p>
                  <p className="text-xs text-slate-500 mt-1">Video ID: {youtubePreview.id}</p>
                </div>
                <button onClick={handleClear} className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0">
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
