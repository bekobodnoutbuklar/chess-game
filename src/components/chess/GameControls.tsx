"use client";

import { Flag, RotateCcw, Volume2, VolumeX, Plus, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface GameControlsProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onFlip: () => void;
  onRestart: () => void;
  onResign: () => void;
  onNewGame: () => void;
  canResign: boolean;
}

export function GameControls({
  soundOn,
  onToggleSound,
  onFlip,
  onRestart,
  onResign,
  onNewGame,
  canResign,
}: GameControlsProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <Button variant="secondary" size="sm" onClick={onFlip}>
        <ArrowLeftRight className="h-4 w-4" />
        Aylantirish
      </Button>
      <Button variant="secondary" size="sm" onClick={onToggleSound} aria-pressed={soundOn}>
        {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        Ovoz
      </Button>
      <Button variant="secondary" size="sm" onClick={onRestart}>
        <RotateCcw className="h-4 w-4" />
        Qayta
      </Button>
      <Button variant="danger" size="sm" onClick={onResign} disabled={!canResign}>
        <Flag className="h-4 w-4" />
        Taslim
      </Button>
      <Button variant="outline" size="sm" onClick={onNewGame} className="col-span-2 sm:col-span-2">
        <Plus className="h-4 w-4" />
        Yangi o‘yin
      </Button>
    </div>
  );
}