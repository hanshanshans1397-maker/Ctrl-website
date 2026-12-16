import { usePageHeroEntrance } from "../hooks/usePageHeroEntrance";
import { usePageMeta } from "../hooks/usePageMeta";
import { DiplomacyPageContent } from "./generated/DiplomacyContent";

export default function DiplomacyPage() {
  usePageHeroEntrance();
  usePageMeta("diplomacy");

  return <DiplomacyPageContent />;
}
