import React, { useEffect, useState } from 'react';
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
import { EnagicCatalogPage } from './components/EnagicCatalogPage';
import {
  CATALOG_ITEMS,
  CatalogSlug,
  DivisionCatalogPage,
} from './components/DivisionCatalogPage';
import { AdminAssetModal } from './components/AdminAssetModal';
import { BackToTop } from './components/BackToTop';
import { ProductCategory, ProjectCategory } from './types/nueder';

const resolveRouteFromHash = (): 'home' | CatalogSlug => {
  if (typeof window === 'undefined') return 'home';
  const found = CATALOG_ITEMS.find((item) => item.hash === window.location.hash);
  return found ? found.slug : 'home';
};

const CorporateProfileContent: React.FC = () => {
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [activeRoute, setActiveRoute] = useState<'home' | CatalogSlug>(resolveRouteFromHash);

  useEffect(() => {
    const syncRoute = () => {
      setActiveRoute(resolveRouteFromHash());
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const openCatalog = (slug: CatalogSlug) => {
    const target = CATALOG_ITEMS.find((item) => item.slug === slug);
    if (target && window.location.hash !== target.hash) {
      window.location.hash = target.hash;
    }
    setActiveRoute(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToHome = () => {
    if (resolveRouteFromHash() !== 'home') {
      window.location.hash = '#home';
    }
    setActiveRoute('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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

  if (activeRoute === 'enagic') {
    return (
      <>
        <EnagicCatalogPage onBackHome={backToHome} onNavigateCatalog={openCatalog} />
        <BackToTop />
        <AdminAssetModal />
      </>
    );
  }

  if (activeRoute !== 'home') {
    return (
      <>
        <DivisionCatalogPage
          slug={activeRoute}
          onBackHome={backToHome}
          onNavigateCatalog={openCatalog}
        />
        <BackToTop />
        <AdminAssetModal />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071E43]">
      <Navbar onOpenCatalog={openCatalog} />
      <main className="flex-1">
        <HeroSection />
        <AboutAndVisionSection />
        <BusinessUnitsSection
          onExploreBusiness={handleExploreBusiness}
          onOpenEnagicCatalog={() => openCatalog('enagic')}
        />
        <PortfolioSection
          activeCategory={projectCategory}
          onSelectCategory={setProjectCategory}
        />
        <ClientsAndPartnersSection />
        <InternationalTimelineSection />
        <DocumentationAndLegalitySection />
        <ContactAndFooterSection onOpenEnagicCatalog={() => openCatalog('enagic')} />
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
