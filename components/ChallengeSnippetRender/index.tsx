import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "../ui/card";
import { codeToHtml } from "shiki";

type ChallengeSnippetRenderProps = {
  snippet: string;
  id: string;
  className?: string;
};

export default async function ChallengeSnippetRender({
  snippet,
  className,
  id,
}: Readonly<ChallengeSnippetRenderProps>) {
  const html = await codeToHtml(snippet, {
    lang: "typescript",
    theme: "vitesse-dark",
  });

  const lineCount = snippet.split("\n").length;

  return (
    <Card className={cn("p-0 overflow-hidden gap-0", className)}>
      <CardHeader className="relative bg-muted flex items-center justify-between h-8">
        <div className="absolute flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="w-full text-center font-semibold uppercase">{id}</span>
      </CardHeader>

      <CardContent className="p-0">
        <div className="flex overflow-x-auto">
          <div className="select-none shrink-0 border-r border-border px-3 text-right text-muted-foreground">
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </CardContent>
    </Card>
  );
}
