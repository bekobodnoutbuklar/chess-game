import type { Metadata } from "next";
import { GameScreen } from "@/components/chess/GameScreen";

export const metadata: Metadata = {
  title: "Ikki kishilik o‘yin",
  description:
    "Bitta qurilmada ikki o‘yinchi uchun mahalliy shaxmat. Username kiriting, vaqtni tanlang va navbat bilan o‘ynang.",
};

export default function LocalGamePage() {
  return <GameScreen mode="local" />;
}