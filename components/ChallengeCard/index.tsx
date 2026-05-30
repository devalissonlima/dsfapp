import { Challenge } from "@/app/types/Challenge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type ChallengeCardProps = {
  challenge: Challenge;
};

export default function ChallengeCard({
  challenge,
}: Readonly<ChallengeCardProps>) {
  return (
    <div className="w-full max-w-2xl fixed bottom-0 p-2 py-6 md:py-12 z-50">
      <Card>
        <CardContent>
          <CardHeader className="relative! mb-4 px-0">
            <CardTitle className="text-lg md:text-3xl font-semibold">
              #DSF{challenge.id}
            </CardTitle>
            <CardDescription className="line-clamp-2 md:line-clamp-5 text-base md:text-lg">
              {challenge.title}
            </CardDescription>
            <span className="absolute right-0 top-0">
              {challenge.createdAt}
            </span>
          </CardHeader>
          <Link href="/dsf">
            <Button
              size="lg"
              className="w-full flex justify-between h-fit py-2 px-4 hover:cursor-pointer group"
            >
              <span className="text-2xl">Testar</span>
              <ArrowRight className="w-8! h-8! -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 duration-100" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
