import type { Metadata } from "next";
import { GameScreen } from "@/components/chess/GameScreen";

export const metadata: Metadata = {
  title: "Bot bilan o‘ynash",
  description:
    "Stockfish 19 botiga qarshi Easy, Medium yoki Hard darajada shaxmat o‘ynang. Vaqt, yurishlar tarixi va statistika avtomatik yangilanadi.",
};

export default function PlayPage() {
  return <GameScreen mode="bot" />;
}