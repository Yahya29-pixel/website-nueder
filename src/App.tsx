import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AssetProvider, useAssets } from './context/AssetContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndVisionSection } from './components/AboutAndVisionSection';
import { LeadershipSection } from './components/LeadershipSection';
import { BusinessUnitsSection } from './components/BusinessUnitsSection';
import { ProductsSolutionsSection } from './components/ProductsSolutionsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientsAndPartnersSection } from './components/ClientsAndPartnersSection';
import { InternationalTimelineSection } from './components/InternationalTimelineSection';
import { DocumentationAndLegalitySection } from './components/DocumentationAndLegalitySection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import { AdminAssetModal } from './components/AdminAssetModal';
import { BackToTop } from './components/BackToTop';
import { ProductCategory, ProjectCategory } from './types/nueder';

const CorporateProfileContent: React.FC = () => {
  const { setPreselectedProductInquiry } = useAssets();
  const [productCategory, setProductCategory] = useState<ProductCategory>('All');
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');

  const handleExploreBusiness = (
    targetProductCat: ProductCategory,
    targetProjectCat: ProjectCategory
  ) => {
    setProductCategory(targetProductCat);
    setProjectCategory(targetProjectCat);

    const targetId = targetProductCat === 'All' ? '#projects' : '#solutions';
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestInquiry = (productName: string) => {
    setPreselectedProductInquiry(productName);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071E43]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutAndVisionSection />
        <LeadershipSection />
        <BusinessUnitsSection onExploreBusiness={handleExploreBusiness} />
        <ProductsSolutionsSection
          activeCategory={productCategory}
          onSelectCategory={setProductCategory}
          onRequestInquiry={handleRequestInquiry}
        />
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
      <AssetProvider>
        <CorporateProfileContent />
      </AssetProvider>
    </MotionConfig>
  );
}
