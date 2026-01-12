"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Download, Trash2 } from "lucide-react";
import type { Song } from "@/types";
// date-fns는 선택사항이므로 간단한 포맷팅으로 대체
const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

interface SongCardProps {
  song: Song;
  onPlay?: (song: Song) => void;
  onDownload?: (song: Song) => void;
  onDelete?: (song: Song) => void;
}

export default function SongCard({ song, onPlay, onDownload, onDelete }: SongCardProps) {
  return (
    <Card className="bg-card border-border hover:border-purple-600/50 transition-colors">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{song.title || "제목 없음"}</CardTitle>
            <CardDescription className="mt-1">
              {formatDate(song.createdAt)}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            {song.status === "completed" && song.audioUrl && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onPlay?.(song)}
                  className="h-8 w-8 p-0"
                >
                  <Play className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDownload?.(song)}
                  className="h-8 w-8 p-0"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete?.(song)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground line-clamp-2">{song.prompt}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="px-2 py-1 rounded bg-muted">
              {song.model.toUpperCase()}
            </span>
            {song.instrumental && (
              <span className="px-2 py-1 rounded bg-muted">인스트루멘탈</span>
            )}
            <span
              className={`px-2 py-1 rounded ${
                song.status === "completed"
                  ? "bg-green-500/20 text-green-500"
                  : song.status === "generating"
                  ? "bg-yellow-500/20 text-yellow-500"
                  : "bg-red-500/20 text-red-500"
              }`}
            >
              {song.status === "completed"
                ? "완료"
                : song.status === "generating"
                ? "생성 중"
                : "실패"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

