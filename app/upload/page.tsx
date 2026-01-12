import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UploadPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">업로드</CardTitle>
          <CardDescription>음악 파일 업로드</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">업로드 기능이 곧 제공될 예정입니다!</p>
        </CardContent>
      </Card>
    </div>
  );
}

