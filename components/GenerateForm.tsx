"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import PromptTextarea from "@/components/PromptTextarea";
import { useGenerate } from "@/hooks/useGenerate";
import type { Constitution } from "@/store/generateStore";

export default function GenerateForm() {
  const {
    model,
    isCustomMode,
    isMultiplePrompts,
    rawPromptInput,
    isInstrumental,
    numberOfSongs,
    advancedOption,
    constitutionMode,
    selectedConstitution,
    lyrics,
    setModel,
    toggleCustomMode,
    toggleMultiplePrompts,
    setRawPromptInput,
    toggleInstrumental,
    setNumberOfSongs,
    setAdvancedOption,
    toggleConstitutionMode,
    setSelectedConstitution,
    setLyrics,
    handleGenerate,
    validatePrompts,
    generateConstitutionVibes,
    isHydrated,
  } = useGenerate();

  const handleSubmit = () => {
    if (!validatePrompts()) {
      if (isMultiplePrompts) {
        alert("잘못된 JSON 형식입니다. 프롬프트 배열을 확인해주세요.");
      } else {
        alert("프롬프트를 입력해주세요.");
      }
      return;
    }

    handleGenerate();
  };

  // hydration 완료 전에는 로딩 상태 표시 (선택사항)
  if (!isHydrated) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="py-8">
          <p className="text-center text-muted-foreground">로딩 중...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">음악 생성</CardTitle>
        <CardDescription>Suno AI로 음악을 생성하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Model Selection */}
        <div className="space-y-2">
          <Label htmlFor="model">모델</Label>
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger id="model">
              <SelectValue placeholder="모델 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="V5 (Latest)">V5 (최신)</SelectItem>
              <SelectItem value="V4.5">V4.5</SelectItem>
              <SelectItem value="V4">V4</SelectItem>
              <SelectItem value="V3.5">V3.5</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Custom Mode Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>커스텀 모드 (고급)</Label>
            <p className="text-sm text-muted-foreground">고급 커스터마이징 옵션 활성화</p>
          </div>
          <Toggle
            pressed={isCustomMode}
            onPressedChange={toggleCustomMode}
            aria-label="커스텀 모드 토글"
          >
            {isCustomMode ? "켜짐" : "꺼짐"}
          </Toggle>
        </div>

        {/* Multiple Prompts Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>다중 프롬프트 (JSON 배열)</Label>
            <p className="text-sm text-muted-foreground">JSON 배열을 사용하여 프롬프트를 순환합니다</p>
          </div>
          <Toggle
            pressed={isMultiplePrompts}
            onPressedChange={toggleMultiplePrompts}
            aria-label="다중 프롬프트 토글"
          >
            {isMultiplePrompts ? "켜짐" : "꺼짐"}
          </Toggle>
        </div>

        {/* 8체질 모드 */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>8체질 모드</Label>
              <p className="text-sm text-muted-foreground">체질에 맞는 음악 바이브 자동 생성</p>
            </div>
            <Switch
              checked={constitutionMode}
              onCheckedChange={toggleConstitutionMode}
              aria-label="8체질 모드 토글"
            />
          </div>

          {constitutionMode && (
            <div className="space-y-4 pl-4 border-l-2 border-purple-600/30">
              <div className="space-y-2">
                <Label htmlFor="constitution">체질 선택</Label>
                <Select
                  value={selectedConstitution}
                  onValueChange={(value) => setSelectedConstitution(value as Constitution)}
                >
                  <SelectTrigger id="constitution">
                    <SelectValue placeholder="체질을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="목양">목양</SelectItem>
                    <SelectItem value="목음">목음</SelectItem>
                    <SelectItem value="토양">토양</SelectItem>
                    <SelectItem value="토음">토음</SelectItem>
                    <SelectItem value="금양">금양</SelectItem>
                    <SelectItem value="금음">금음</SelectItem>
                    <SelectItem value="수양">수양</SelectItem>
                    <SelectItem value="수음">수음</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {selectedConstitution && (
                <Button
                  onClick={generateConstitutionVibes}
                  variant="outline"
                  className="w-full bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-400 border-cyan-600/30"
                >
                  체질 바이브로 프롬프트 생성
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Prompts Textarea */}
        <PromptTextarea
          value={rawPromptInput}
          onChange={setRawPromptInput}
          multiplePrompts={isMultiplePrompts}
          onMultiplePromptsChange={(value) => {
            if (value !== isMultiplePrompts) {
              toggleMultiplePrompts();
            }
          }}
        />

        {/* Instrumental Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>인스트루멘탈 (보컬 없음)</Label>
            <p className="text-sm text-muted-foreground">보컬 없이 음악 생성</p>
          </div>
          <Toggle
            pressed={isInstrumental}
            onPressedChange={toggleInstrumental}
            aria-label="인스트루멘탈 토글"
          >
            {isInstrumental ? "켜짐" : "꺼짐"}
          </Toggle>
        </div>

        {/* 가사 입력 */}
        {!isInstrumental && (
          <div className="space-y-2">
            <Label htmlFor="lyrics">가사 (선택사항)</Label>
            <Textarea
              id="lyrics"
              placeholder="가사를 입력하세요...&#10;&#10;예:&#10;Verse 1:&#10;오늘도 하루가 지나가고&#10;내일을 기다리며 살아가네&#10;&#10;Chorus:&#10;꿈을 향해 달려가자&#10;함께라면 두렵지 않아"
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              className="min-h-[150px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              가사를 입력하면 각 프롬프트에 가사가 포함되어 노래가 생성됩니다.
            </p>
          </div>
        )}

        {/* Advanced Options */}
        <div className="space-y-2">
          <Label htmlFor="advanced">고급 옵션</Label>
          <Select value={advancedOption} onValueChange={setAdvancedOption}>
            <SelectTrigger id="advanced">
              <SelectValue placeholder="옵션 선택 (다양성, 고품질, 속도 등)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="diversity">다양성</SelectItem>
              <SelectItem value="high-quality">고품질</SelectItem>
              <SelectItem value="speed">속도</SelectItem>
              <SelectItem value="creativity">창의성</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Number of Songs Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="song-count">곡 개수</Label>
            <span className="text-sm font-medium text-purple-600">{numberOfSongs}곡</span>
          </div>
          <Slider
            id="song-count"
            min={1}
            max={200}
            step={1}
            value={[numberOfSongs]}
            onValueChange={(values) => setNumberOfSongs(values[0])}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1</span>
            <span>100</span>
            <span>200</span>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleSubmit}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-xl font-semibold"
          size="lg"
        >
          음악 생성
        </Button>
      </CardContent>
    </Card>
  );
}
