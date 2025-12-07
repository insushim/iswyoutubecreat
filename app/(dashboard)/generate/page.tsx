"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Sparkles,
  Pencil,
  Search,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TOPIC_CATEGORIES, CATEGORY_COLORS, searchCategories, type Subcategory } from "@/lib/constants/categories";

export default function GeneratePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);

  const categories = Object.values(TOPIC_CATEGORIES);

  const filteredSubcategories = searchQuery
    ? searchCategories(searchQuery)
    : selectedCategory
      ? TOPIC_CATEGORIES[selectedCategory]?.subcategories || []
      : [];

  const handleSubcategorySelect = (subcategory: Subcategory) => {
    setSelectedSubcategory(subcategory);
    // Navigate to template selection with the selected topic
    router.push(`/generate/template?topic=${encodeURIComponent(subcategory.name)}&subcategory=${subcategory.id}`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          새 영상 만들기
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          주제를 선택하거나 직접 입력하세요
        </p>
      </div>

      {/* Options */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card
          className="cursor-pointer transition-all hover:border-indigo-300 hover:shadow-lg"
          onClick={() => router.push("/generate/custom")}
        >
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
              <Pencil className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                커스텀 주제
              </h3>
              <p className="text-sm text-gray-500">
                원하는 주제를 직접 입력하세요
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer transition-all hover:border-indigo-300 hover:shadow-lg"
          onClick={() => setSelectedCategory(null)}
        >
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                카테고리에서 선택
              </h3>
              <p className="text-sm text-gray-500">
                75개 이상의 주제 중 선택하세요
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          type="search"
          placeholder="주제 검색... (예: 습관, 시간관리, 투자)"
          className="pl-10"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setSelectedCategory(null);
          }}
        />
      </div>

      {/* Categories or Search Results */}
      {searchQuery ? (
        // Search Results
        <div>
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            검색 결과 ({filteredSubcategories.length})
          </h2>
          {filteredSubcategories.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSubcategories.map((sub) => (
                <Card
                  key={sub.id}
                  className="cursor-pointer transition-all hover:border-indigo-300 hover:shadow-md"
                  onClick={() => handleSubcategorySelect(sub)}
                >
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {sub.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {sub.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-gray-200 p-8 text-center dark:border-gray-800">
              <p className="text-gray-500">
                검색 결과가 없습니다. 다른 키워드로 검색하거나{" "}
                <Link href="/generate/custom" className="text-indigo-600 hover:underline">
                  커스텀 주제
                </Link>
                를 입력해보세요.
              </p>
            </div>
          )}
        </div>
      ) : selectedCategory ? (
        // Subcategories
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              전체 카테고리
            </Button>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-medium">
              {TOPIC_CATEGORIES[selectedCategory]?.icon}{" "}
              {TOPIC_CATEGORIES[selectedCategory]?.name}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPIC_CATEGORIES[selectedCategory]?.subcategories.map((sub) => (
              <Card
                key={sub.id}
                className="cursor-pointer transition-all hover:border-indigo-300 hover:shadow-md"
                onClick={() => handleSubcategorySelect(sub)}
              >
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {sub.name}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {sub.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        // All Categories
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => {
            const colors = CATEGORY_COLORS[category.id] || {
              bg: "bg-gray-100",
              text: "text-gray-700",
            };
            return (
              <Card
                key={category.id}
                className="cursor-pointer transition-all hover:border-indigo-300 hover:shadow-lg"
                onClick={() => setSelectedCategory(category.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{category.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {category.subcategories.length}개 주제
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1">
                    {category.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className={`rounded-full px-2 py-0.5 text-xs ${colors.bg} ${colors.text}`}
                      >
                        {sub.name}
                      </span>
                    ))}
                    {category.subcategories.length > 3 && (
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-800">
                        +{category.subcategories.length - 3}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
