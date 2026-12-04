import type { Metadata } from "next";
import { PieceLearning } from "@/components/learn/PieceLearning";

export const metadata: Metadata = {
  title: "Figuralarni o‘rganish",
  description:
    "Shoh, farzin, rux, fil, ot va piyodani interaktiv doskada o‘rganing. Yurishlar, olish usullari, maxsus qoidalar va amaliy mashqlar.",
};

export default function LearnPage() {
  return <PieceLearning />;
}