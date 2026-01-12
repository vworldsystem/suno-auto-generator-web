// TypeScript 타입 정의

export type Model = "v5" | "v4_5" | "v4" | "v3_5";

export type AdvancedOption = "diversity" | "high-quality" | "speed" | "creativity";

export interface Prompt {
  id: string;
  text: string;
  createdAt: Date;
}

export interface GenerateConfig {
  model: Model;
  customMode: boolean;
  multiplePrompts: boolean;
  prompts: string | string[]; // 단일 프롬프트 또는 JSON 배열
  instrumental: boolean;
  advancedOption?: AdvancedOption;
  songCount: number;
}

export interface Song {
  id: string;
  title: string;
  prompt: string;
  model: Model;
  instrumental: boolean;
  createdAt: Date;
  status: "generating" | "completed" | "failed";
  audioUrl?: string;
  duration?: number;
}

export interface Batch {
  id: string;
  name: string;
  config: GenerateConfig;
  songs: Song[];
  createdAt: Date;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number; // 0-100
}


