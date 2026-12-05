import { StorytellingContainer } from '@/components/storytelling/StorytellingContainer';
import { AboutSection } from '@/sections/AboutSection';
import { BranchesSection } from '@/sections/BranchesSection';
import { CorporateVideoSection } from '@/sections/CorporateVideoSection';
import { FAQSection } from '@/sections/FAQSection';
import { HomeSection } from '@/sections/HomeSection';
import { MilestonesSection } from '@/sections/MilestonesSection';
import { PortfolioSection } from '@/sections/PortfolioSection';
import { ProgramsSection } from '@/sections/ProgramsSection';

export function LandingPage() {
  return (
    <StorytellingContainer>
      <HomeSection />
      <AboutSection />
      <ProgramsSection />
      <PortfolioSection />
      <MilestonesSection />
      <CorporateVideoSection />
      <BranchesSection />
      <FAQSection />
    </StorytellingContainer>
  );
}
