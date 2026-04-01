'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { ProgressMotivationOutput } from "@/ai/flows/progress-motivation-flow";
import { Confetti } from "./confetti";

interface CelebrationDialogProps {
  motivation: ProgressMotivationOutput;
  onOpenChange: (open: boolean) => void;
}

export function CelebrationDialog({ motivation, onOpenChange }: CelebrationDialogProps) {
  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center">
        <Confetti />
        <DialogHeader className="pt-8">
          <DialogTitle className="text-3xl font-bold">
            <span className="text-4xl mr-2">{motivation.emoji}</span>
             Awesome Job!
          </DialogTitle>
          <DialogDescription className="text-lg text-muted-foreground pt-4">
            {motivation.message}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
