"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Grid,
  List,
  Play,
  MoreHorizontal,
  Download,
  Trash2,
  Edit,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock data
const mockVideos = [
  {
    id: "1",
    title: "성공하는 사람들의 5가지 습관",
    status: "ready",
    category: "자기계발",
    duration: 312,
    createdAt: "2024-01-15",
    views: 0,
  },
  {
    id: "2",
    title: "시간 관리의 비밀: 하루를 48시간처럼 쓰는 법",
    status: "generating",
    category: "생산성",
    duration: 0,
    createdAt: "2024-01-14",
    views: 0,
  },
  {
    id: "3",
    title: "투자 초보자를 위한 재테크 입문",
    status: "ready",
    category: "재테크",
    duration: 425,
    createdAt: "2024-01-13",
    views: 1250,
  },
  {
    id: "4",
    title: "스트레스 관리: 마음의 평화를 찾는 7가지 방법",
    status: "ready",
    category: "건강/웰빙",
    duration: 287,
    createdAt: "2024-01-12",
    views: 890,
  },
  {
    id: "5",
    title: "리더십의 핵심: 팀을 이끄는 5가지 원칙",
    status: "failed",
    category: "비즈니스",
    duration: 0,
    createdAt: "2024-01-11",
    views: 0,
  },
];

export default function VideosPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const formatDuration = (seconds: number) => {
    if (!seconds) return "--:--";
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ready":
        return <Badge variant="success">완료</Badge>;
      case "generating":
        return <Badge variant="default">생성 중</Badge>;
      case "processing":
        return <Badge variant="secondary">처리 중</Badge>;
      case "failed":
        return <Badge variant="destructive">실패</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filteredVideos = mockVideos.filter((video) => {
    const matchesSearch = video.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || video.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || video.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            내 영상
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            생성된 영상 목록을 관리하세요
          </p>
        </div>
        <Button asChild>
          <Link href="/generate">
            <Plus className="mr-2 h-4 w-4" />
            새 영상 만들기
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="영상 검색..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 상태</SelectItem>
              <SelectItem value="ready">완료</SelectItem>
              <SelectItem value="generating">생성 중</SelectItem>
              <SelectItem value="failed">실패</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="카테고리" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 카테고리</SelectItem>
              <SelectItem value="자기계발">자기계발</SelectItem>
              <SelectItem value="생산성">생산성</SelectItem>
              <SelectItem value="재테크">재테크</SelectItem>
              <SelectItem value="건강/웰빙">건강/웰빙</SelectItem>
              <SelectItem value="비즈니스">비즈니스</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex rounded-lg border border-gray-200 p-1 dark:border-gray-800">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Videos */}
      {filteredVideos.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVideos.map((video) => (
              <Card
                key={video.id}
                className="group overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="relative aspect-video bg-gradient-to-br from-indigo-500 to-purple-600">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white/80" />
                  </div>
                  <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs text-white">
                    {formatDuration(video.duration)}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/videos/${video.id}`}>보기</Link>
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    {getStatusBadge(video.status)}
                    <span className="text-xs text-gray-500">{video.category}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredVideos.map((video) => (
              <Card key={video.id} className="transition-all hover:shadow-md">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="relative h-20 w-36 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="h-8 w-8 text-white/80" />
                    </div>
                    <div className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                      {formatDuration(video.duration)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {video.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2">
                      {getStatusBadge(video.status)}
                      <span className="text-sm text-gray-500">
                        {video.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {video.createdAt}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/videos/${video.id}`}>보기</Link>
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-16 dark:border-gray-700">
          <Play className="h-12 w-12 text-gray-300 dark:text-gray-700" />
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
            영상이 없습니다
          </h3>
          <p className="mt-1 text-gray-500">
            {searchQuery || statusFilter !== "all" || categoryFilter !== "all"
              ? "검색 조건에 맞는 영상이 없습니다"
              : "첫 번째 영상을 만들어보세요"}
          </p>
          <Button className="mt-4" asChild>
            <Link href="/generate">
              <Plus className="mr-2 h-4 w-4" />
              새 영상 만들기
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
