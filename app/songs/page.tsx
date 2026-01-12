import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SongsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">곡</CardTitle>
          <CardDescription>생성된 곡 목록</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">아직 곡이 없습니다. 음악을 생성해보세요!</p>
        </CardContent>
      </Card>
    </div>
  );
}

