import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/nuederData';

export const BackToTop: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = `${COMPANY_INFO.whatsapp.url}?text=${encodeURIComponent(
    t(
      'Hello PT Nueder Indonesia, I would like to inquire about your services.',
      'Halo PT Nueder Indonesia, saya ingin bertanya mengenai layanan Anda.'
    )
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Chat via WhatsApp', 'Hubungi via WhatsApp')}
        title={`WhatsApp: ${COMPANY_INFO.whatsapp.display}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1fb858] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071E43]"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#071E43] text-white shadow-lg hover:bg-[#0756A5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13B8C5]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
