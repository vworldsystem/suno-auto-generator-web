"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PromptTextareaProps {
  value: string;
  onChange: (value: string) => void;
  multiplePrompts: boolean;
  onMultiplePromptsChange: (value: boolean) => void;
}

export default function PromptTextarea({
  value,
  onChange,
  multiplePrompts,
  onMultiplePromptsChange,
}: PromptTextareaProps) {
  const [vibeInput, setVibeInput] = useState("");

  const handleVibeGenerate = () => {
    if (!vibeInput.trim()) return;

    // Vibe 입력을 기반으로 5개의 프롬프트 자동 생성
    const generatedPrompts = [
      `${vibeInput} - 활기차고 경쾌한`,
      `${vibeInput} - 차분하고 평화로운`,
      `${vibeInput} - 드라마틱하고 강렬한`,
      `${vibeInput} - 부드럽고 달콤한`,
      `${vibeInput} - 생동감 있고 화려한`,
    ];

    onChange(JSON.stringify(generatedPrompts, null, 2));
    onMultiplePromptsChange(true);
  };

  return (
    <div className="space-y-4">
      {multiplePrompts ? (
        <div className="space-y-2">
          <Label htmlFor="prompts">프롬프트 (JSON 배열)*</Label>
          <Textarea
            id="prompts"
            placeholder='프롬프트 JSON 배열을 입력하세요... 예: ["프롬프트1", "프롬프트2", ...] 곡은 0,1,2,0,1,2... 순서로 순환됩니다'
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-[200px] font-mono text-sm"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="prompts">프롬프트*</Label>
          <Textarea
            id="prompts"
            placeholder="음악 프롬프트를 입력하세요..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-[100px]"
          />
        </div>
      )}

      {/* Vibe Input Helper */}
      <Card className="bg-muted/50 border-border">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <Label htmlFor="vibe">Vibe 입력 → JSON Array 5개 자동 생성</Label>
            </div>
            <div className="flex gap-2">
              <input
                id="vibe"
                type="text"
                placeholder="예: 경쾌한 일렉트로닉 음악"
                value={vibeInput}
                onChange={(e) => setVibeInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <Button
                onClick={handleVibeGenerate}
                variant="outline"
                className="bg-purple-600 hover:bg-purple-700 text-white border-purple-600"
              >
                생성
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


