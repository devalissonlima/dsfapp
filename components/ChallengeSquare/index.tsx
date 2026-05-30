import { CheckCircle, Lock, Play, X } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Challenge } from "@/app/types/Challenge";

type ChallengeSquareProps = {
  challenge: Challenge;
};

export default function ChallengeSquare({
  challenge,
}: Readonly<ChallengeSquareProps>) {
  return (
    <Card className="aspect-square w-full hover:cursor-pointer hover:-translate-y-2 hover:scale-105 transform duration-100">
      <CardContent className="flex justify-center items-center h-full">
        {challenge.status == "avaliable" && <Play className="w-10 h-10" />}
        {challenge.status == "lock" && <Lock className="w-10 h-10" />}
        {challenge.status == "success" && <CheckCircle className="w-10 h-10" />}
        {challenge.status == "error" && <X className="w-10 h-10" />}
      </CardContent>
    </Card>
  );
}
