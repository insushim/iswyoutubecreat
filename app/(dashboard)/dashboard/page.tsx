import Link from "next/link";
import {
  Video,
  Sparkles,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  // Mock data - replace with actual data
  const stats = {
    totalVideos: 24,
    thisMonth: 12,
    monthlyLimit: 200,
    costThisMonth: 1.2,
    budgetLimit: 10,
  };

  const recentVideos = [
    {
      id: "1",
      title: "성공하는 사람들의 5가지 습관",
      status: "ready",
      category: "자기계발",
      createdAt: "2024-01-15",
      thumbnail: null,
    },
    {
      id: "2",
      title: "시간 관리의 비밀: 하루를 48시간처럼 쓰는 법",
      status: "generating",
      category: "생산성",
      createdAt: "2024-01-14",
      thumbnail: null,
    },
    {
      id: "3",
      title: "투자 초보자를 위한 재테크 입문",
      status: "ready",
      category: "재테크",
      createdAt: "2024-01-13",
      thumbnail: null,
    },
  ];

  const queueItems = [
    { id: "1", title: "명상의 효과", status: "processing", progress: 75 },
    { id: "2", title: "리더십 스킬", status: "pending", progress: 0 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            대시보드
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            영상 생성 현황과 통계를 확인하세요
          </p>
        </div>
        <Button asChild>
          <Link href="/generate">
            <Plus className="mr-2 h-4 w-4" />
            새 영상 만들기
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              전체 영상
            </CardTitle>
            <Video className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVideos}</div>
            <p className="text-xs text-gray-500">+{stats.thisMonth} 이번 달</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              이번 달 생성
            </CardTitle>
            <Sparkles className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.thisMonth}/{stats.monthlyLimit}
            </div>
            <Progress
              value={(stats.thisMonth / stats.monthlyLimit) * 100}
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              이번 달 비용
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${stats.costThisMonth.toFixed(2)}
            </div>
            <p className="text-xs text-gray-500">
              예산: ${stats.budgetLimit.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              대기 중인 작업
            </CardTitle>
            <Clock className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{queueItems.length}</div>
            <p className="text-xs text-gray-500">작업 처리 중</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Videos */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>최근 영상</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/videos">
                  전체 보기
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentVideos.map((video) => (
                  <div
                    key={video.id}
                    className="flex items-center gap-4 rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                  >
                    <div className="flex h-16 w-28 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 dark:text-white truncate">
                        {video.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge
                          variant={
                            video.status === "ready" ? "success" : "secondary"
                          }
                        >
                          {video.status === "ready" ? "완료" : "생성 중"}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {video.category}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/videos/${video.id}`}>보기</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Queue Status */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>생성 대기열</CardTitle>
            </CardHeader>
            <CardContent>
              {queueItems.length > 0 ? (
                <div className="space-y-4">
                  {queueItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {item.title}
                        </span>
                        <Badge
                          variant={
                            item.status === "processing"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {item.status === "processing" ? "처리 중" : "대기"}
                        </Badge>
                      </div>
                      {item.status === "processing" && (
                        <div className="mt-2">
                          <Progress value={item.progress} />
                          <p className="mt-1 text-right text-xs text-gray-500">
                            {item.progress}%
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Clock className="h-12 w-12 text-gray-300 dark:text-gray-700" />
                  <p className="mt-4 text-sm text-gray-500">
                    대기 중인 작업이 없습니다
                  </p>
                  <Button className="mt-4" size="sm" asChild>
                    <Link href="/generate">
                      <Plus className="mr-2 h-4 w-4" />
                      새 영상 만들기
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>빠른 작업</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline" asChild>
                <Link href="/generate">
                  <Sparkles className="mr-2 h-4 w-4" />
                  새 영상 생성
                </Link>
              </Button>
              <Button className="w-full justify-start" variant="outline" asChild>
                <Link href="/batch">
                  <Clock className="mr-2 h-4 w-4" />
                  배치 작업 관리
                </Link>
              </Button>
              <Button className="w-full justify-start" variant="outline" asChild>
                <Link href="/templates">
                  <Video className="mr-2 h-4 w-4" />
                  템플릿 관리
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
