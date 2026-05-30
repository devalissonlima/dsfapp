"use client";
import { ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ChallengeRevealButtonProps = {
  response: string;
};

export default function ChallengeRevealButton({
  response,
}: Readonly<ChallengeRevealButtonProps>) {
  const [open, setOpen] = useState(false);
  function toggleOpen() {
    setOpen(!open);
  }
  return (
    <div>
      <Button
        variant="ghost"
        className="cursor-pointer underline text-lg"
        onClick={() => toggleOpen()}
      >
        Revelar
        <ChevronRight className={cn("duration-100", open && "rotate-90")} />
      </Button>
      {open && <p className="text-lg">{response}</p>}
    </div>
  );
}
