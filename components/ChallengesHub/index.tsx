import challengesArr from "@/app/mock/challenges";
import ChallengeSquare from "../ChallengeSquare";
import { v4 } from "uuid";
import { ScrollArea } from "../ui/scroll-area";

export default function ChallengesHub() {
  return (
    <ScrollArea className="h-screen">
      <div className="grid grid-cols-4 lg:grid-cols-6 gap-2 auto-rows-min p-2 pb-[40vh] md:pb-[25vh] lg:pb-[30vh]">
        {challengesArr.map((item) => (
          <ChallengeSquare key={v4()} challenge={item} />
        ))}
      </div>
    </ScrollArea>
  );
}
