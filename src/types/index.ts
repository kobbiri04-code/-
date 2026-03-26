export type VideoSource = 'upload' | 'youtube';

export type EditingStyle = 'shorts' | 'highlight' | 'educational' | 'cinematic' | 'meme' | 'animation';

export type SubtitleStyle = 'bold_yellow' | 'minimal_white' | 'neon' | 'caption' | 'karaoke';

export type NarrationVoice = 'male_calm' | 'male_energetic' | 'female_calm' | 'female_energetic' | 'ai_voice';

export type ProcessingStep = 
  | 'idle'
  | 'uploading'
  | 'analyzing'
  | 'detecting_scenes'
  | 'generating_subtitles'
  | 'adding_narration'
  | 'applying_style'
  | 'rendering'
  | 'complete'
  | 'error';

export interface VideoProject {
  id: string;
  title: string;
  sourceType: VideoSource;
  sourceUrl?: string;
  thumbnailUrl?: string;
  duration?: number;
  status: ProcessingStep;
  progress: number;
  createdAt: Date;
  settings: EditingSettings;
  outputUrl?: string;
}

export interface EditingSettings {
  style: EditingStyle;
  subtitleStyle: SubtitleStyle;
  subtitleEnabled: boolean;
  narrationEnabled: boolean;
  narrationVoice: NarrationVoice;
  bgmEnabled: boolean;
  bgmVolume: number;
  autoEditPoints: boolean;
  targetDuration: number; // seconds
  aspectRatio: '9:16' | '16:9' | '1:1';
  addIntro: boolean;
  addOutro: boolean;
  speedMultiplier: number;
}

export interface SubtitleSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  style?: Partial<SubtitleStyle>;
}

export interface EditPoint {
  timestamp: number;
  type: 'cut' | 'transition' | 'highlight';
  score: number;
}

export interface AnalysisResult {
  editPoints: EditPoint[];
  subtitles: SubtitleSegment[];
  highlights: { start: number; end: number; score: number }[];
  suggestedTitle?: string;
  suggestedTags?: string[];
}
