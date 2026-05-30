import Link from "next/link";
import challengesArr from "../mock/challenges";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import ChallengeRevealButton from "@/components/ChallengeRevealButton";
import ChallengeSnippetRender from "@/components/ChallengeSnippetRender";

export default async function ChallengePage() {
  const challenge = challengesArr[0];

  return (
    <div className="relative w-full max-w-2xl p-2">
      <div className="mb-28 mt-12">
        <Link href="/">
          <Button
            size="icon"
            variant="outline"
            className="absolute top-12 left-2 w-10 h-10 cursor-pointer"
          >
            <ArrowLeft />
          </Button>
        </Link>
      </div>
      <ChallengeSnippetRender
        snippet={challenge.codeSnippet}
        className="mb-4"
        id={`#DSF${challenge.id}`}
      />
      <h2 className="text-xl mb-4">{challenge.title}</h2>
      <ChallengeRevealButton response={challenge.explanation} />
    </div>
  );
}
