'use client';

import { Sparkles, Zap, Film, Type, Mic, BarChart3, ArrowRight, Play, CheckCircle, Star } from 'lucide-react';

interface HomePageProps {
  onGetStarted: () => void;
}

const features = [
  {
    icon: Zap,
    color: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/20',
    iconColor: 'text-yellow-400',
    title: 'AI 자동 편집점',
    description: 'GPT-4 Vision이 영상을 분석해 최적의 컷 포인트를 자동으로 감지합니다',
  },
  {
    icon: Type,
    color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/20',
    iconColor: 'text-blue-400',
    title: '자동 자막 생성',
    description: 'Whisper AI로 음성을 인식하고 원클릭으로 스타일리시한 자막을 삽입합니다',
  },
  {
    icon: Mic,
    color: 'from-green-500/20 to-emerald-500/20 border-green-500/20',
    iconColor: 'text-green-400',
    title: 'AI 나레이션',
    description: '5가지 AI 음성으로 자동 나레이션을 생성해 영상에 바로 적용합니다',
  },
  {
    icon: Film,
    color: 'from-purple-500/20 to-pink-500/20 border-purple-500/20',
    iconColor: 'text-purple-400',
    title: '다양한 스타일',
    description: '쇼츠, 하이라이트, 교육용, 시네마틱 등 6가지 스타일 자동 변환',
  },
  {
    icon: BarChart3,
    color: 'from-red-500/20 to-pink-500/20 border-red-500/20',
    iconColor: 'text-red-400',
    title: '성과 분석',
    description: '편집된 영상의 예상 조회수, 리텐션율을 AI가 예측해드립니다',
  },
  {
    icon: Sparkles,
    color: 'from-brand-500/20 to-purple-500/20 border-brand-500/20',
    iconColor: 'text-brand-400',
    title: '원클릭 내보내기',
    description: 'YouTube Shorts 최적화 설정으로 바로 업로드 가능한 영상 출력',
  },
];

const stats = [
  { value: '10,000+', label: '처리된 영상' },
  { value: '3분', label: '평균 처리 시간' },
  { value: '98%', label: '사용자 만족도' },
  { value: '6가지', label: '편집 스타일' },
];

const steps = [
  {
    n: '01',
    title: '영상 업로드',
    desc: 'MP4, MOV 등 영상 파일을 업로드하거나 YouTube URL을 입력하세요',
    icon: Film,
  },
  {
    n: '02',
    title: '스타일 선택',
    desc: '쇼츠, 하이라이트, 교육용 등 원하는 편집 스타일과 자막을 설정하세요',
    icon: Sparkles,
  },
  {
    n: '03',
    title: 'AI 자동 편집',
    desc: 'AI가 영상을 분석하고 편집점 감지, 자막 생성, 나레이션을 자동으로 처리합니다',
    icon: Zap,
  },
];

export default function HomePage({ onGetStarted }: HomePageProps) {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 text-brand-300 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            GPT-4 Vision + Whisper AI 기반
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            유튜브 영상을
            <br />
            <span className="gradient-text">AI가 자동으로</span>
            <br />
            편집해드립니다
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            영상을 업로드하기만 하면 AI가 편집점 감지, 자막 생성, 나레이션 추가,
            스타일 적용까지 모두 자동으로 처리합니다.
            <strong className="text-white"> 쇼츠 대박은 기획력과 AI 편집의 조합입니다.</strong>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={onGetStarted}
              className="btn-primary text-base py-4 px-8 flex items-center gap-2 justify-center shadow-2xl shadow-brand-500/30"
            >
              <Sparkles className="w-5 h-5" />
              무료로 시작하기
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary text-base py-4 px-8 flex items-center gap-2 justify-center">
              <Play className="w-5 h-5 text-brand-400" />
              데모 영상 보기
            </button>
          </div>

          {/* Demo preview card */}
          <div className="relative max-w-4xl mx-auto">
            <div className="card overflow-hidden">
              <div className="bg-dark-900 rounded-xl overflow-hidden">
                {/* Fake editor UI */}
                <div className="bg-dark-950 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-slate-500 ml-2">AutoEdit AI - 편집기</span>
                </div>
                <div className="grid grid-cols-3 gap-0 h-48 sm:h-64">
                  {/* Left panel */}
                  <div className="border-r border-white/5 p-4 space-y-2">
                    <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                    <div className="h-16 bg-gradient-to-br from-brand-500/20 to-purple-500/20 rounded-xl border border-brand-500/20 flex items-center justify-center">
                      <Film className="w-6 h-6 text-brand-400" />
                    </div>
                    <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                    <div className="space-y-1">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex gap-1">
                          <div className="w-1 h-4 rounded-full bg-brand-500/40" />
                          <div className={`h-4 rounded-full bg-white/10`} style={{ width: `${40 + i * 15}%` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Center - preview */}
                  <div className="bg-dark-950 flex items-center justify-center relative">
                    <div className="w-24 h-40 rounded-xl bg-gradient-to-b from-dark-800 to-dark-900 border border-white/10 flex flex-col items-center justify-end overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-purple-500/10" />
                      {/* Subtitle overlay */}
                      <div className="relative w-full px-2 pb-3">
                        <div className="bg-yellow-400 text-black text-[8px] font-black px-1 py-0.5 rounded text-center">
                          AI 자동 편집 완료!
                        </div>
                      </div>
                    </div>
                    {/* Play button */}
                    <div className="absolute w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </div>
                  </div>
                  {/* Right panel */}
                  <div className="border-l border-white/5 p-4 space-y-2">
                    <div className="h-2 w-2/3 bg-white/10 rounded-full" />
                    <div className="space-y-1.5">
                      {[
                        { color: 'bg-green-500', label: 'AI 자막' },
                        { color: 'bg-blue-500', label: '편집점' },
                        { color: 'bg-purple-500', label: '나레이션' },
                      ].map(({ color, label }) => (
                        <div key={label} className="flex items-center gap-2 bg-dark-900 rounded-lg px-2 py-1.5">
                          <div className={`w-2 h-2 rounded-full ${color}`} />
                          <span className="text-[10px] text-slate-400">{label}</span>
                          <CheckCircle className="w-3 h-3 text-green-400 ml-auto" />
                        </div>
                      ))}
                    </div>
                    {/* Progress */}
                    <div className="progress-bar mt-3">
                      <div className="progress-fill" style={{ width: '78%' }} />
                    </div>
                    <p className="text-[10px] text-brand-400 font-mono">처리 중... 78%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl sm:text-4xl font-black gradient-text mb-1">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              3단계로 끝나는 AI 편집
            </h2>
            <p className="text-slate-400">복잡한 편집 지식이 없어도 누구나 쉽게 사용할 수 있습니다</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map(({ n, title, desc, icon: Icon }, i) => (
              <div key={n} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 right-[-30px] w-14 text-slate-600 z-10">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
                <div className="card hover:border-brand-500/20 transition-all duration-300 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 border border-brand-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-brand-400" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Step {n}</span>
                      <h3 className="text-lg font-bold text-white mt-1 mb-2">{title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              강력한 AI 편집 기능
            </h2>
            <p className="text-slate-400">수익 2억을 만들어낸 자동화 기술을 경험하세요</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, color, iconColor, title, description }) => (
              <div
                key={title}
                className={`relative p-6 rounded-2xl bg-gradient-to-br border ${color} hover:scale-[1.02] transition-all duration-200 cursor-default group`}
              >
                <div className={`w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-white mb-4">실제 사용자 후기</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: '쇼츠대폭발',
                desc: 'AI 편집 덕분에 하루 수익 500만원을 달성했습니다. 기획에만 집중할 수 있어서 최고예요!',
                stars: 5,
                tag: '유튜브 크리에이터',
              },
              {
                name: 'N잡러 김씨',
                desc: '본업 퇴근 후 2시간만 투자해서 월 300만원 추가 수입을 만들었어요. AI 나레이션이 특히 완벽합니다.',
                stars: 5,
                tag: '직장인 N잡러',
              },
              {
                name: '유튜브 강의팀',
                desc: '강의 영상을 쇼츠로 자동 변환하는 기능이 정말 유용합니다. 편집 시간이 90% 줄었어요.',
                stars: 5,
                tag: '교육 채널 운영자',
              },
            ].map(({ name, desc, stars, tag }) => (
              <div key={name} className="card hover:border-brand-500/20 transition-all duration-200">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">"{desc}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{name}</p>
                    <p className="text-xs text-slate-400">{tag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-purple-500/10 to-pink-500/10" />
            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-brand-500/40">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4">
                지금 바로 시작하세요
              </h2>
              <p className="text-slate-400 mb-8">
                첫 3개 영상은 무료입니다. 신용카드 없이 바로 시작할 수 있습니다.
              </p>
              <button
                onClick={onGetStarted}
                className="btn-primary text-base py-4 px-10 flex items-center gap-2 justify-center mx-auto shadow-2xl shadow-brand-500/30"
              >
                <Sparkles className="w-5 h-5" />
                무료로 편집 시작
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
