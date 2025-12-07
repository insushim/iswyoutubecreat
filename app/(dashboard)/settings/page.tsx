"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

// Icons
const KeyIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const VolumeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const WalletIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const SaveIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("api");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // API Settings
  const [apiSettings, setApiSettings] = useState({
    geminiApiKey: "",
    googleCloudApiKey: "",
    unsplashApiKey: "",
    pexelsApiKey: "",
    pixabayApiKey: "",
  });

  // Video Settings
  const [videoSettings, setVideoSettings] = useState({
    defaultTemplate: "educational",
    defaultResolution: "1080p",
    defaultFrameRate: 30,
    autoPublish: false,
    watermarkEnabled: false,
    watermarkText: "",
  });

  // Audio Settings
  const [audioSettings, setAudioSettings] = useState({
    defaultVoice: "ko-KR-Wavenet-A",
    voiceSpeed: 1.0,
    voicePitch: 0,
    bgmEnabled: true,
    bgmVolume: 0.3,
    defaultBgmCategory: "motivational",
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    generationComplete: true,
    budgetAlerts: true,
    weeklyReport: false,
    errorAlerts: true,
  });

  // Budget Settings
  const [budgetSettings, setBudgetSettings] = useState({
    monthlyBudget: 10,
    warningThreshold: 70,
    criticalThreshold: 90,
    autoStopOnBudget: false,
  });

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSaving(false);
    setSaveSuccess(true);

    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const maskApiKey = (key: string) => {
    if (!key || key.length < 8) return key;
    return key.slice(0, 4) + "..." + key.slice(-4);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">설정</h1>
          <p className="text-muted-foreground">
            서비스 환경을 설정하세요
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <span className="animate-spin mr-2">
              <SaveIcon />
            </span>
          ) : saveSuccess ? (
            <CheckIcon />
          ) : (
            <SaveIcon />
          )}
          {isSaving ? "저장 중..." : saveSuccess ? "저장됨" : "저장"}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="api" className="flex items-center gap-2">
            <KeyIcon />
            <span className="hidden sm:inline">API 키</span>
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <VideoIcon />
            <span className="hidden sm:inline">영상</span>
          </TabsTrigger>
          <TabsTrigger value="audio" className="flex items-center gap-2">
            <VolumeIcon />
            <span className="hidden sm:inline">음성</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <BellIcon />
            <span className="hidden sm:inline">알림</span>
          </TabsTrigger>
          <TabsTrigger value="budget" className="flex items-center gap-2">
            <WalletIcon />
            <span className="hidden sm:inline">예산</span>
          </TabsTrigger>
        </TabsList>

        {/* API Keys Tab */}
        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API 키 설정</CardTitle>
              <CardDescription>
                외부 서비스 연동을 위한 API 키를 설정하세요.
                키는 암호화되어 저장됩니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="gemini">Google Gemini API Key</Label>
                <div className="flex gap-2">
                  <Input
                    id="gemini"
                    type="password"
                    placeholder="AIzaSy..."
                    value={apiSettings.geminiApiKey}
                    onChange={(e) =>
                      setApiSettings({ ...apiSettings, geminiApiKey: e.target.value })
                    }
                  />
                  <Button variant="outline">테스트</Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Google AI Studio에서 발급받은 API 키를 입력하세요.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="google-cloud">Google Cloud TTS API Key</Label>
                <div className="flex gap-2">
                  <Input
                    id="google-cloud"
                    type="password"
                    placeholder="서비스 계정 JSON 또는 API 키"
                    value={apiSettings.googleCloudApiKey}
                    onChange={(e) =>
                      setApiSettings({ ...apiSettings, googleCloudApiKey: e.target.value })
                    }
                  />
                  <Button variant="outline">테스트</Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Google Cloud Console에서 TTS API를 활성화하고 키를 발급받으세요.
                </p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-4">이미지 검색 API (선택)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unsplash">Unsplash</Label>
                    <Input
                      id="unsplash"
                      type="password"
                      placeholder="Access Key"
                      value={apiSettings.unsplashApiKey}
                      onChange={(e) =>
                        setApiSettings({ ...apiSettings, unsplashApiKey: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pexels">Pexels</Label>
                    <Input
                      id="pexels"
                      type="password"
                      placeholder="API Key"
                      value={apiSettings.pexelsApiKey}
                      onChange={(e) =>
                        setApiSettings({ ...apiSettings, pexelsApiKey: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pixabay">Pixabay</Label>
                    <Input
                      id="pixabay"
                      type="password"
                      placeholder="API Key"
                      value={apiSettings.pixabayApiKey}
                      onChange={(e) =>
                        setApiSettings({ ...apiSettings, pixabayApiKey: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Settings Tab */}
        <TabsContent value="video" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>영상 기본 설정</CardTitle>
              <CardDescription>
                새로운 영상 생성 시 적용될 기본값을 설정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>기본 템플릿</Label>
                  <Select
                    value={videoSettings.defaultTemplate}
                    onValueChange={(value) =>
                      setVideoSettings({ ...videoSettings, defaultTemplate: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="템플릿 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="educational">교육적 설명</SelectItem>
                      <SelectItem value="motivational">동기부여</SelectItem>
                      <SelectItem value="listicle">리스트형</SelectItem>
                      <SelectItem value="storytelling">스토리텔링</SelectItem>
                      <SelectItem value="quickTip">빠른 팁</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>기본 해상도</Label>
                  <Select
                    value={videoSettings.defaultResolution}
                    onValueChange={(value) =>
                      setVideoSettings({ ...videoSettings, defaultResolution: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="해상도 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="720p">720p (HD)</SelectItem>
                      <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                      <SelectItem value="4k">4K (Ultra HD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>프레임 레이트</Label>
                  <Select
                    value={String(videoSettings.defaultFrameRate)}
                    onValueChange={(value) =>
                      setVideoSettings({ ...videoSettings, defaultFrameRate: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="FPS 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24">24 FPS</SelectItem>
                      <SelectItem value="30">30 FPS</SelectItem>
                      <SelectItem value="60">60 FPS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>자동 게시</Label>
                    <p className="text-sm text-muted-foreground">
                      영상 생성 완료 후 자동으로 YouTube에 업로드
                    </p>
                  </div>
                  <Switch
                    checked={videoSettings.autoPublish}
                    onCheckedChange={(checked) =>
                      setVideoSettings({ ...videoSettings, autoPublish: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>워터마크</Label>
                    <p className="text-sm text-muted-foreground">
                      영상에 워터마크 텍스트 추가
                    </p>
                  </div>
                  <Switch
                    checked={videoSettings.watermarkEnabled}
                    onCheckedChange={(checked) =>
                      setVideoSettings({ ...videoSettings, watermarkEnabled: checked })
                    }
                  />
                </div>

                {videoSettings.watermarkEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-2"
                  >
                    <Label htmlFor="watermark">워터마크 텍스트</Label>
                    <Input
                      id="watermark"
                      placeholder="예: @MyChannel"
                      value={videoSettings.watermarkText}
                      onChange={(e) =>
                        setVideoSettings({ ...videoSettings, watermarkText: e.target.value })
                      }
                    />
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audio Settings Tab */}
        <TabsContent value="audio" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>음성 설정</CardTitle>
              <CardDescription>
                TTS 음성과 배경 음악 설정을 조정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>기본 음성</Label>
                <Select
                  value={audioSettings.defaultVoice}
                  onValueChange={(value) =>
                    setAudioSettings({ ...audioSettings, defaultVoice: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="음성 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ko-KR-Wavenet-A">여성 A (Wavenet)</SelectItem>
                    <SelectItem value="ko-KR-Wavenet-B">여성 B (Wavenet)</SelectItem>
                    <SelectItem value="ko-KR-Wavenet-C">남성 A (Wavenet)</SelectItem>
                    <SelectItem value="ko-KR-Wavenet-D">남성 B (Wavenet)</SelectItem>
                    <SelectItem value="ko-KR-Neural2-A">여성 (Neural2)</SelectItem>
                    <SelectItem value="ko-KR-Neural2-B">남성 (Neural2)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>음성 속도</Label>
                    <span className="text-sm text-muted-foreground">
                      {audioSettings.voiceSpeed.toFixed(1)}x
                    </span>
                  </div>
                  <Slider
                    value={[audioSettings.voiceSpeed]}
                    onValueChange={([value]) =>
                      setAudioSettings({ ...audioSettings, voiceSpeed: value })
                    }
                    min={0.5}
                    max={2.0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>음성 피치</Label>
                    <span className="text-sm text-muted-foreground">
                      {audioSettings.voicePitch > 0 ? "+" : ""}
                      {audioSettings.voicePitch}
                    </span>
                  </div>
                  <Slider
                    value={[audioSettings.voicePitch]}
                    onValueChange={([value]) =>
                      setAudioSettings({ ...audioSettings, voicePitch: value })
                    }
                    min={-20}
                    max={20}
                    step={1}
                  />
                </div>
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>배경 음악</Label>
                    <p className="text-sm text-muted-foreground">
                      영상에 배경 음악 추가
                    </p>
                  </div>
                  <Switch
                    checked={audioSettings.bgmEnabled}
                    onCheckedChange={(checked) =>
                      setAudioSettings({ ...audioSettings, bgmEnabled: checked })
                    }
                  />
                </div>

                {audioSettings.bgmEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <Label>BGM 볼륨</Label>
                        <span className="text-sm text-muted-foreground">
                          {Math.round(audioSettings.bgmVolume * 100)}%
                        </span>
                      </div>
                      <Slider
                        value={[audioSettings.bgmVolume]}
                        onValueChange={([value]) =>
                          setAudioSettings({ ...audioSettings, bgmVolume: value })
                        }
                        min={0}
                        max={1}
                        step={0.05}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>기본 BGM 카테고리</Label>
                      <Select
                        value={audioSettings.defaultBgmCategory}
                        onValueChange={(value) =>
                          setAudioSettings({ ...audioSettings, defaultBgmCategory: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="카테고리 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="motivational">동기부여</SelectItem>
                          <SelectItem value="calm">잔잔한</SelectItem>
                          <SelectItem value="upbeat">활기찬</SelectItem>
                          <SelectItem value="corporate">비즈니스</SelectItem>
                          <SelectItem value="ambient">앰비언트</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>알림 설정</CardTitle>
              <CardDescription>
                중요한 이벤트에 대한 알림을 설정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>이메일 알림</Label>
                  <p className="text-sm text-muted-foreground">
                    이메일로 알림 받기
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailNotifications}
                  onCheckedChange={(checked) =>
                    setNotificationSettings({
                      ...notificationSettings,
                      emailNotifications: checked,
                    })
                  }
                />
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>영상 생성 완료</Label>
                    <p className="text-sm text-muted-foreground">
                      영상 생성이 완료되면 알림
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.generationComplete}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        generationComplete: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>예산 알림</Label>
                    <p className="text-sm text-muted-foreground">
                      예산 임계값 도달 시 알림
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.budgetAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        budgetAlerts: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>주간 리포트</Label>
                    <p className="text-sm text-muted-foreground">
                      매주 사용량 및 비용 리포트 발송
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.weeklyReport}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        weeklyReport: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>오류 알림</Label>
                    <p className="text-sm text-muted-foreground">
                      영상 생성 실패 시 즉시 알림
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.errorAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        errorAlerts: checked,
                      })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Budget Tab */}
        <TabsContent value="budget" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>예산 설정</CardTitle>
              <CardDescription>
                월간 예산과 알림 임계값을 설정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="budget">월간 예산 (USD)</Label>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">$</span>
                  <Input
                    id="budget"
                    type="number"
                    min={1}
                    max={1000}
                    value={budgetSettings.monthlyBudget}
                    onChange={(e) =>
                      setBudgetSettings({
                        ...budgetSettings,
                        monthlyBudget: parseInt(e.target.value) || 0,
                      })
                    }
                    className="text-2xl font-bold max-w-[150px]"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  권장: 월 200개 영상 기준 $5
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>경고 임계값</Label>
                    <Badge variant="secondary">
                      {budgetSettings.warningThreshold}%
                    </Badge>
                  </div>
                  <Slider
                    value={[budgetSettings.warningThreshold]}
                    onValueChange={([value]) =>
                      setBudgetSettings({ ...budgetSettings, warningThreshold: value })
                    }
                    min={50}
                    max={90}
                    step={5}
                  />
                  <p className="text-xs text-muted-foreground">
                    예산의 {budgetSettings.warningThreshold}% 도달 시 경고
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>위험 임계값</Label>
                    <Badge variant="destructive">
                      {budgetSettings.criticalThreshold}%
                    </Badge>
                  </div>
                  <Slider
                    value={[budgetSettings.criticalThreshold]}
                    onValueChange={([value]) =>
                      setBudgetSettings({ ...budgetSettings, criticalThreshold: value })
                    }
                    min={80}
                    max={100}
                    step={5}
                  />
                  <p className="text-xs text-muted-foreground">
                    예산의 {budgetSettings.criticalThreshold}% 도달 시 위험 알림
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>예산 초과 시 자동 중지</Label>
                    <p className="text-sm text-muted-foreground">
                      월간 예산 100% 도달 시 영상 생성 자동 중지
                    </p>
                  </div>
                  <Switch
                    checked={budgetSettings.autoStopOnBudget}
                    onCheckedChange={(checked) =>
                      setBudgetSettings({ ...budgetSettings, autoStopOnBudget: checked })
                    }
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">예상 비용 (월 200개 영상 기준)</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-muted-foreground">Gemini AI</span>
                  <span className="font-medium text-green-600">$0 (무료 한도)</span>
                  <span className="text-muted-foreground">TTS (Neural)</span>
                  <span className="font-medium">~$3.20</span>
                  <span className="text-muted-foreground">스토리지</span>
                  <span className="font-medium text-green-600">$0 (무료 한도)</span>
                  <span className="text-muted-foreground">렌더링</span>
                  <span className="font-medium text-green-600">$0 (셀프 호스팅)</span>
                  <span className="font-medium border-t pt-2">총 예상</span>
                  <span className="font-bold border-t pt-2">~$3.20/월</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
