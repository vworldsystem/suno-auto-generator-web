"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Song } from "@/types";

export type Constitution = "목양" | "목음" | "토양" | "토음" | "금양" | "금음" | "수양" | "수음";

interface GenerateState {
  // 상태
  model: string;
  isCustomMode: boolean;
  isMultiplePrompts: boolean;
  rawPromptInput: string;
  prompts: string[]; // 파싱된 프롬프트 배열
  isInstrumental: boolean;
  numberOfSongs: number; // 1~100
  advancedOption: string;
  songs: Song[];
  currentBatchId: string | null;
  // 8체질 관련
  constitutionMode: boolean;
  selectedConstitution: Constitution | "";
  // 가사 관련
  lyrics: string;

  // 액션
  setModel: (model: string) => void;
  toggleCustomMode: () => void;
  toggleMultiplePrompts: () => void;
  setRawPromptInput: (input: string) => void;
  parsePrompts: () => void; // rawPromptInput → prompts 변환, JSON try-catch
  toggleInstrumental: () => void;
  setNumberOfSongs: (count: number) => void;
  setAdvancedOption: (option: string) => void;
  addSong: (song: Song) => void;
  updateSong: (id: string, updates: Partial<Song>) => void;
  clearSongs: () => void;
  // 8체질 액션
  toggleConstitutionMode: () => void;
  setSelectedConstitution: (constitution: Constitution | "") => void;
  // 가사 액션
  setLyrics: (lyrics: string) => void;
}

// 디버깅: localStorage 초기화 (필요시 주석 해제)
// if (typeof window !== "undefined") {
//   localStorage.removeItem("suno-auto-storage");
//   console.log("localStorage 초기화 완료");
// }

export const useGenerateStore = create<GenerateState>()(
  persist(
    (set) => ({
      // 초기 상태
      model: "V5 (Latest)",
      isCustomMode: false,
      isMultiplePrompts: true,
      rawPromptInput: "",
      prompts: [],
      isInstrumental: false,
      numberOfSongs: 5,
      advancedOption: "",
      songs: [],
      currentBatchId: null,
      // 8체질 초기 상태
      constitutionMode: false,
      selectedConstitution: "",
      // 가사 초기 상태
      lyrics: "",

      // 액션
      setModel: (model) => set({ model }),

      toggleCustomMode: () =>
        set((state) => ({ isCustomMode: !state.isCustomMode })),

      toggleMultiplePrompts: () =>
        set((state) => ({ isMultiplePrompts: !state.isMultiplePrompts })),

      setRawPromptInput: (input) => set({ rawPromptInput: input }),

      parsePrompts: () =>
        set((state) => {
          if (!state.rawPromptInput.trim()) {
            return { prompts: [] };
          }

          if (state.isMultiplePrompts) {
            // JSON 배열 파싱
            try {
              const parsed = JSON.parse(state.rawPromptInput);
              if (Array.isArray(parsed)) {
                return {
                  prompts: parsed.filter(
                    (item): item is string => typeof item === "string"
                  ),
                };
              }
              // 배열이 아니면 단일 항목으로 처리
              return { prompts: [String(parsed)] };
            } catch (error) {
              // JSON 파싱 실패 시 빈 배열 반환
              console.error("JSON 파싱 실패:", error);
              return { prompts: [] };
            }
          } else {
            // 단일 프롬프트 모드
            return { prompts: [state.rawPromptInput.trim()] };
          }
        }),

      toggleInstrumental: () =>
        set((state) => ({ isInstrumental: !state.isInstrumental })),

      setNumberOfSongs: (count) =>
        set({
          numberOfSongs: Math.max(1, Math.min(100, count)), // 1~100 범위 제한
        }),

      setAdvancedOption: (option) => set({ advancedOption: option }),

      addSong: (song) =>
        set((state) => ({
          songs: [...state.songs, song],
        })),

      updateSong: (id, updates) =>
        set((state) => ({
          songs: state.songs.map((song) =>
            song.id === id ? { ...song, ...updates } : song
          ),
        })),

      clearSongs: () => set({ songs: [] }),

      // 8체질 액션
      toggleConstitutionMode: () =>
        set((state) => ({ constitutionMode: !state.constitutionMode })),

      setSelectedConstitution: (constitution) =>
        set({ selectedConstitution: constitution }),

      // 가사 액션
      setLyrics: (lyrics) => set({ lyrics }),
    }),
    {
      name: "suno-auto-storage", // localStorage 키 이름
      storage: createJSONStorage(() => localStorage),
      // persist 옵션: songs는 저장하되, currentBatchId는 저장하지 않음
      partialize: (state) => ({
        model: state.model,
        isCustomMode: state.isCustomMode,
        isMultiplePrompts: state.isMultiplePrompts,
        rawPromptInput: state.rawPromptInput,
        prompts: state.prompts,
        isInstrumental: state.isInstrumental,
        numberOfSongs: state.numberOfSongs,
        advancedOption: state.advancedOption,
        songs: state.songs,
        constitutionMode: state.constitutionMode,
        selectedConstitution: state.selectedConstitution,
        lyrics: state.lyrics,
        // currentBatchId는 저장하지 않음 (세션별로 관리)
      }),
      // hydration 에러 방지: 자동 hydration 스킵
      skipHydration: true,
    }
  )
);

// 클라이언트에서만 hydration 실행
if (typeof window !== "undefined") {
  useGenerateStore.persist.rehydrate();
}
