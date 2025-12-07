import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Video, Zap, BarChart3, Globe } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600">
              <span className="text-lg font-bold text-white">A</span>
            </div>
            <span className="font-bold text-xl gradient-text">AutoMotivator</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              기능
            </Link>
            <Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              가격
            </Link>
            <Link href="#faq" className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              FAQ
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">시작하기</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300">
              <Sparkles className="mr-2 h-4 w-4" />
              AI 기반 자동화 플랫폼
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">YouTube 영상을</span>
              <span className="block gradient-text">자동으로 생성하세요</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400 sm:text-xl">
              Gemini AI로 스크립트 생성부터 나레이션, 영상 편집까지.
              <br className="hidden sm:block" />
              50개 이상의 주제 카테고리로 고품질 콘텐츠를 만들어보세요.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="xl" asChild>
                <Link href="/dashboard">
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="#demo">데모 보기</Link>
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                신용카드 불필요
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                월 10개 무료
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                언제든 취소 가능
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              강력한 기능들
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              AI 기술을 활용한 완전 자동화 영상 제작
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                AI 스크립트 생성
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Gemini 2.0 Flash로 시청자의 관심을 끄는 매력적인 스크립트를 자동 생성합니다.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <Video className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                자동 영상 제작
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                TTS 나레이션, 무료 스톡 이미지, Ken Burns 효과로 프로페셔널한 영상을 생성합니다.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                배치 생성
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                한 번에 여러 영상을 예약하고 자동으로 생성합니다. 콘텐츠 캘린더로 일정 관리까지.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                멀티 플랫폼
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                YouTube, Shorts, TikTok, Instagram Reels까지. 하나의 콘텐츠로 모든 플랫폼 커버.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                AI 최적화
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                제목, 썸네일, 설명까지 AI가 분석하고 최적화합니다. 클릭률 예측 기능 포함.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
                <span className="text-xl">💰</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                합리적인 비용
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                월 $5 미만으로 200개 영상 생성. 무료 API와 스마트 캐싱으로 비용 최소화.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-24 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              75개 이상의 주제 카테고리
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              자기계발부터 테크까지, 원하는 주제로 영상을 만들어보세요
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              { icon: '🌱', name: '자기계발' },
              { icon: '💼', name: '비즈니스' },
              { icon: '📖', name: '학습/교육' },
              { icon: '💰', name: '재테크' },
              { icon: '🏃', name: '건강/웰빙' },
              { icon: '🧠', name: '심리/마인드' },
              { icon: '👥', name: '인간관계' },
              { icon: '⏰', name: '생산성' },
              { icon: '💡', name: '창의성' },
              { icon: '🖥️', name: '테크/디지털' },
              { icon: '🎨', name: '라이프스타일' },
              { icon: '📱', name: '콘텐츠/미디어' },
              { icon: '🌍', name: '글로벌/문화' },
            ].map((cat) => (
              <div
                key={cat.name}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-indigo-300 hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-indigo-600 dark:hover:bg-indigo-900/30"
              >
                <span>{cat.icon}</span>
                {cat.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-16 sm:px-12 sm:py-24">
            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                지금 바로 시작하세요
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
                복잡한 영상 편집 없이, AI가 모든 것을 처리합니다.
                <br />
                첫 10개 영상은 무료입니다.
              </p>
              <div className="mt-8">
                <Button
                  size="xl"
                  className="bg-white text-indigo-600 hover:bg-gray-100"
                  asChild
                >
                  <Link href="/dashboard">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="absolute inset-0 -z-0">
              <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600">
                <span className="text-lg font-bold text-white">A</span>
              </div>
              <span className="font-bold text-lg">AutoMotivator Pro</span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} AutoMotivator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
