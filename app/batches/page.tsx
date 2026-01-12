import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BatchesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">배치</CardTitle>
          <CardDescription>배치 생성 기록</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">아직 배치가 없습니다. 생성하기를 시작하면 배치 기록을 볼 수 있습니다!</p>
        </CardContent>
      </Card>
    </div>
  );
}

