// 8체질 바이브 키워드 매핑
import type { Constitution } from "@/store/generateStore";

export const constitutionVibes: Record<Constitution, string[]> = {
  목양: [
    "energetic k-hiphop",
    "uplifting synthwave",
    "motivational rap",
    "bright major key",
    "120-140BPM",
    "driving bass",
    "powerful vocals",
    "dynamic rhythm",
    "upbeat tempo",
    "confident energy",
  ],
  목음: [
    "mellow acoustic",
    "gentle folk",
    "soft indie",
    "warm harmonies",
    "80-100BPM",
    "calming strings",
    "whisper vocals",
    "peaceful melody",
    "relaxing atmosphere",
    "tender emotion",
  ],
  토양: [
    "grounded rock",
    "steady beat",
    "solid foundation",
    "balanced harmony",
    "100-120BPM",
    "deep bass",
    "stable rhythm",
    "reliable groove",
    "centered energy",
    "comforting sound",
  ],
  토음: [
    "meditative ambient",
    "deep contemplation",
    "slow burn",
    "introspective mood",
    "60-80BPM",
    "minimal arrangement",
    "spacious sound",
    "thoughtful pace",
    "inner reflection",
    "serene landscape",
  ],
  금양: [
    "sharp electronic",
    "precise rhythm",
    "crisp production",
    "clear structure",
    "130-150BPM",
    "metallic sounds",
    "defined edges",
    "organized pattern",
    "focused energy",
    "refined quality",
  ],
  금음: [
    "delicate piano",
    "subtle nuances",
    "refined elegance",
    "gentle precision",
    "90-110BPM",
    "soft textures",
    "careful details",
    "polished sound",
    "sophisticated mood",
    "graceful flow",
  ],
  수양: [
    "flowing water sounds",
    "fluid rhythm",
    "smooth transitions",
    "liquid melody",
    "110-130BPM",
    "wave-like patterns",
    "adaptable structure",
    "flexible tempo",
    "natural flow",
    "organic movement",
  ],
  수음: [
    "deep ocean ambient",
    "mysterious depths",
    "fluid harmony",
    "submerged atmosphere",
    "70-90BPM",
    "underwater textures",
    "flowing currents",
    "hidden layers",
    "profound emotion",
    "immersive soundscape",
  ],
};

// 보컬/악기 랜덤 옵션
export const vocalOptions = [
  "powerful male vocals",
  "sweet female vocals",
  "harmonious duet",
  "layered harmonies",
  "emotional delivery",
  "clear pronunciation",
  "expressive singing",
  "vocal ad-libs",
];

export const instrumentOptions = [
  "acoustic guitar",
  "electric guitar",
  "piano",
  "synthesizer",
  "strings",
  "drums",
  "bass",
  "brass",
  "woodwinds",
  "electronic elements",
];

/**
 * 체질 바이브로 프롬프트 배열 생성
 * @param constitution 선택된 체질
 * @param count 생성할 프롬프트 개수 (4~8)
 * @returns 프롬프트 문자열 배열
 */
export function generateConstitutionPrompts(
  constitution: Constitution,
  count: number = 6
): string[] {
  const vibes = constitutionVibes[constitution];
  const prompts: string[] = [];

  for (let i = 0; i < count; i++) {
    // 체질 키워드 2~3개 랜덤 선택
    const selectedVibes = shuffleArray([...vibes]).slice(0, 2 + Math.floor(Math.random() * 2));
    
    // 보컬 또는 악기 랜덤 선택
    const vocalOrInstrument = Math.random() > 0.5
      ? shuffleArray([...vocalOptions])[0]
      : shuffleArray([...instrumentOptions])[0];
    
    // BPM 선택
    const bpm = vibes.find(v => v.includes("BPM")) || "100-120BPM";
    
    // 프롬프트 조합
    const promptParts = [
      ...selectedVibes,
      vocalOrInstrument,
      bpm,
    ];
    
    prompts.push(promptParts.join(", "));
  }

  return prompts;
}

/**
 * 배열 셔플 (Fisher-Yates 알고리즘)
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}


