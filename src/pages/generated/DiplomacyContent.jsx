import { Flythrough } from "../../components/Flythrough";
import { ClosingQuote } from "../../components/diplomacy/ClosingQuote";
import { DiplomacyHero } from "../../components/diplomacy/DiplomacyHero";
import { ImpartialitySection } from "../../components/diplomacy/ImpartialitySection";
import { InstitutionsSection } from "../../components/diplomacy/InstitutionsSection";
import { PillarsSection } from "../../components/diplomacy/PillarsSection";
import { ProcessSection } from "../../components/diplomacy/ProcessSection";
import { TimelineSection } from "../../components/diplomacy/TimelineSection";

export function DiplomacyPageContent() {
  return (
    <>
      <DiplomacyHero />
      <PillarsSection />
      <ProcessSection />
      <Flythrough variant="routes" compact />
      <TimelineSection />
      <ImpartialitySection />
      <InstitutionsSection />
      <ClosingQuote />
    </>
  );
}
