import type { Metadata } from "next";
import { StatisticsView } from "@/components/statistics/StatisticsView";

export const metadata: Metadata = {
  title: "Statistika",
  description:
    "ChessMaster o‘yin statistikasi: jami o‘yinlar, g‘alabalar, mag‘lubiyatlar, duranglar va bot darajalari bo‘yicha natijalar.",
};

export default function StatisticsPage() {
  return <StatisticsView />;
}