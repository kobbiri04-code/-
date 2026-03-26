import { ProcessingStep, EditingStyle, SubtitleStyle, NarrationVoice } from '@/types';

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export const processingStepLabels: Record<ProcessingStep, string> = {
  idle: '대기 중',
  uploading: '영상 업로드 중...',
  analyzing: 'AI 영상 분석 중...',
  detecting_scenes: '장면 전환 감지 중...',
  generating_subtitles: '자막 자동 생성 중...',
  adding_narration: '나레이션 추가 중...',
  applying_style: '스타일 적용 중...',
  rendering: '최종 렌더링 중...',
  complete: '편집 완료!',
  error: '오류 발생',
};

export const editingStyleInfo: Record<EditingStyle, { label: string; description: string; emoji: string; color: string }> = {
  shorts: {
    label: '쇼츠 최적화',
    description: '9:16 비율, 빠른 편집점, 임팩트 자막',
    emoji: '📱',
    color: 'from-red-500 to-pink-500',
  },
  highlight: {
    label: '하이라이트',
    description: '핵심 장면만 자동 추출',
    emoji: '⚡',
    color: 'from-yellow-500 to-orange-500',
  },
  educational: {
    label: '교육용',
    description: '자막 강조, 천천히, 체계적 구성',
    emoji: '📚',
    color: 'from-blue-500 to-cyan-500',
  },
  cinematic: {
    label: '시네마틱',
    description: '영화 같은 색감, 2.35:1 비율',
    emoji: '🎬',
    color: 'from-purple-500 to-indigo-500',
  },
  meme: {
    label: '밈 스타일',
    description: '임팩트 폰트, 밈 효과, 빠른 컷',
    emoji: '😂',
    color: 'from-green-500 to-emerald-500',
  },
  animation: {
    label: '애니메이션',
    description: '캐릭터 스타일 필터 적용',
    emoji: '🎨',
    color: 'from-pink-500 to-rose-500',
  },
};

export const subtitleStyleInfo: Record<SubtitleStyle, { label: string; preview: string }> = {
  bold_yellow: { label: '볼드 옐로우', preview: 'Aa' },
  minimal_white: { label: '미니멀 화이트', preview: 'Aa' },
  neon: { label: '네온 글로우', preview: 'Aa' },
  caption: { label: '캡션 박스', preview: 'Aa' },
  karaoke: { label: '가라오케', preview: 'Aa' },
};

export const narrationVoiceInfo: Record<NarrationVoice, { label: string; description: string; emoji: string }> = {
  male_calm: { label: '남성 차분', description: '차분하고 신뢰감 있는 목소리', emoji: '🧑' },
  male_energetic: { label: '남성 에너지', description: '활기차고 신나는 목소리', emoji: '😄' },
  female_calm: { label: '여성 차분', description: '부드럽고 친근한 목소리', emoji: '👩' },
  female_energetic: { label: '여성 에너지', description: '밝고 생동감 있는 목소리', emoji: '🌟' },
  ai_voice: { label: 'AI 성우', description: 'GPT-4 기반 자연스러운 AI 음성', emoji: '🤖' },
};

export function generateProjectId(): string {
  return `proj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function simulateProgress(
  currentStep: ProcessingStep,
  setProgress: (p: number) => void,
  setStep: (s: ProcessingStep) => void,
): void {
  const steps: ProcessingStep[] = [
    'uploading',
    'analyzing',
    'detecting_scenes',
    'generating_subtitles',
    'adding_narration',
    'applying_style',
    'rendering',
    'complete',
  ];

  let stepIndex = 0;
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 3 + 1;
    
    const stepProgress = (stepIndex + 1) / steps.length * 100;
    if (progress >= stepProgress && stepIndex < steps.length - 1) {
      stepIndex++;
      setStep(steps[stepIndex]);
    }

    if (progress >= 100) {
      progress = 100;
      setStep('complete');
      clearInterval(interval);
    }

    setProgress(Math.min(progress, 100));
  }, 200);
}
