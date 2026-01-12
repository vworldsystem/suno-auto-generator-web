"use client";

import { useGenerateStore, type Constitution } from "@/store/generateStore";
import { useEffect, useState } from "react";
import { generateConstitutionPrompts } from "@/lib/constitutionVibes";

export function useGenerate() {
  const store = useGenerateStore();
  const [isHydrated, setIsHydrated] = useState(false);

  // hydration 완료 대기
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleGenerate = async () => {
    // 프롬프트 파싱
    store.parsePrompts();
    
    if (store.prompts.length === 0) {
      if (store.isMultiplePrompts) {
        alert("잘못된 JSON 형식입니다. 프롬프트 배열을 확인해주세요.");
      } else {
        alert("프롬프트를 입력해주세요.");
      }
      return;
    }

    // 8체질 모드가 켜져있으면 체질 바이브를 프롬프트에 섞기
    let finalPrompts = [...store.prompts];
    if (store.constitutionMode && store.selectedConstitution) {
      const constitutionPrompts = generateConstitutionPrompts(
        store.selectedConstitution as Constitution,
        Math.min(4, store.prompts.length)
      );
      // 기존 프롬프트와 체질 프롬프트를 섞기
      finalPrompts = [...store.prompts, ...constitutionPrompts];
      // 랜덤 셔플
      finalPrompts = finalPrompts.sort(() => Math.random() - 0.5);
    }

    // 가사가 있으면 각 프롬프트에 가사 포함
    if (store.lyrics.trim() && !store.isInstrumental) {
      finalPrompts = finalPrompts.map((prompt) => {
        // 가사를 프롬프트에 포함 (Suno API 형식: [Verse 1: 가사...] 형식 또는 그냥 가사 추가)
        return `${prompt}\n\n[Verse]\n${store.lyrics.trim()}`;
      });
    }

    // TODO: API 호출 로직 추가
    console.log("음악 생성 중...", {
      model: store.model,
      isCustomMode: store.isCustomMode,
      isMultiplePrompts: store.isMultiplePrompts,
      prompts: finalPrompts,
      isInstrumental: store.isInstrumental,
      advancedOption: store.advancedOption,
      numberOfSongs: store.numberOfSongs,
      constitutionMode: store.constitutionMode,
      selectedConstitution: store.selectedConstitution,
      lyrics: store.lyrics.trim() || null,
    });
  };

  const validatePrompts = (): boolean => {
    if (store.isMultiplePrompts) {
      try {
        const parsed = JSON.parse(store.rawPromptInput || "[]");
        return Array.isArray(parsed) && parsed.length > 0;
      } catch {
        return false;
      }
    }
    return store.rawPromptInput.trim().length > 0;
  };

  const generateConstitutionVibes = () => {
    if (!store.selectedConstitution) {
      alert("체질을 선택해주세요.");
      return;
    }

    // 4~8개 프롬프트 생성
    const count = 4 + Math.floor(Math.random() * 5); // 4~8
    const prompts = generateConstitutionPrompts(
      store.selectedConstitution as Constitution,
      count
    );

    // JSON 배열로 변환하여 textarea에 채우기
    const jsonString = JSON.stringify(prompts, null, 2);
    store.setRawPromptInput(jsonString);
    
    // 다중 프롬프트 모드로 전환
    if (!store.isMultiplePrompts) {
      store.toggleMultiplePrompts();
    }
  };

  return {
    // 상태
    model: store.model,
    isCustomMode: store.isCustomMode,
    isMultiplePrompts: store.isMultiplePrompts,
    rawPromptInput: store.rawPromptInput,
    prompts: store.prompts,
    isInstrumental: store.isInstrumental,
    numberOfSongs: store.numberOfSongs,
    advancedOption: store.advancedOption,
    songs: store.songs,
    constitutionMode: store.constitutionMode,
    selectedConstitution: store.selectedConstitution,
    lyrics: store.lyrics,
    
    // 액션
    setModel: store.setModel,
    toggleCustomMode: store.toggleCustomMode,
    toggleMultiplePrompts: store.toggleMultiplePrompts,
    setRawPromptInput: store.setRawPromptInput,
    parsePrompts: store.parsePrompts,
    toggleInstrumental: store.toggleInstrumental,
    setNumberOfSongs: store.setNumberOfSongs,
    setAdvancedOption: store.setAdvancedOption,
    addSong: store.addSong,
    updateSong: store.updateSong,
    clearSongs: store.clearSongs,
    toggleConstitutionMode: store.toggleConstitutionMode,
    setSelectedConstitution: store.setSelectedConstitution,
    setLyrics: store.setLyrics,
    
    // 유틸리티
    handleGenerate,
    validatePrompts,
    generateConstitutionVibes,
    isHydrated, // hydration 완료 여부
  };
}
