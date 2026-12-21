import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AssetProvider } from './context/AssetContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndVisionSection } from './components/AboutAndVisionSection';
import { BusinessUnitsSection } from './components/BusinessUnitsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientsAndPartnersSection } from './components/ClientsAndPartnersSection';
import { InternationalTimelineSection } from './components/InternationalTimelineSection';
import { DocumentationAndLegalitySection } from './components/DocumentationAndLegalitySection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import { AdminAssetModal } from './components/AdminAssetModal';
import { BackToTop } from './components/BackToTop';
import { ProductCategory, ProjectCategory } from './types/nueder';

const CorporateProfileContent: React.FC = () => {
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');

  const handleExploreBusiness = (
    _targetProductCat: ProductCategory,
    targetProjectCat: ProjectCategory
  ) => {
    setProjectCategory(targetProjectCat);
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071E43]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutAndVisionSection />
        <BusinessUnitsSection onExploreBusiness={handleExploreBusiness} />
        <PortfolioSection
          activeCategory={projectCategory}
          onSelectCategory={setProjectCategory}
        />
        <ClientsAndPartnersSection />
        <InternationalTimelineSection />
        <DocumentationAndLegalitySection />
        <ContactAndFooterSection />
      </main>
      <BackToTop />
      <AdminAssetModal />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AssetProvider>
          <CorporateProfileContent />
        </AssetProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
