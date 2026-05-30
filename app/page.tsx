import ChallengeCard from "@/components/ChallengeCard";
import ChallengesHub from "@/components/ChallengesHub";
import challengesArr from "./mock/challenges";

export default function Home() {
  console.log(challengesArr[0]);
  return (
    <div className="relative w-full max-w-2xl">
      <ChallengesHub />
      <ChallengeCard challenge={challengesArr[0]} />
    </div>
  );
}
