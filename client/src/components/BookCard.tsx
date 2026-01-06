import { Card } from "@/components/ui/card";

export default function BookCard({ title, instructor }: { title: string; instructor: string }) {
  return (
    <Card className="p-4 hover-elevate transition-all">
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-muted-foreground">{instructor}</p>
    </Card>
  );
}
