import React from 'react';
import { useLocation } from 'react-router-dom';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import { Container, Eyebrow, Pill } from '@/components/landing/v4/kit';
import { useLang } from '@/lib/LanguageContext';
import { useCopy } from '@/lib/siteCopy';

// The mockup's footer links to pages that have no content yet (About, Careers, Press, Privacy,
// Terms). Each lands here and says so plainly. Replace a route in App.jsx when its page is written.
const TEXT = {
  en: { eyebrow: 'Coming soon', body: 'This page has not been written yet. Questions in the meantime? Write to us.', back: 'Back to home' },
  es: { eyebrow: 'Muy pronto', body: 'Esta página aún no está escrita. ¿Preguntas mientras tanto? Escríbenos.', back: 'Volver al inicio' },
  pt: { eyebrow: 'Em breve', body: 'Esta página ainda não foi escrita. Dúvidas enquanto isso? Escreva para nós.', back: 'Voltar ao início' },
};

export default function ComingSoon() {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const t = TEXT[lang] || TEXT.en;
  const title = useCopy(lang).footer.cols.flatMap((c) => c.links).find(([, href]) => href === pathname)?.[0] || 'Tefi';
  return (
    <MarketingLayout>
      <section aria-labelledby="soon-title" className="bg-[#F8F3EA] pt-32 lg:pt-40 pb-20 lg:pb-28 text-center">
        <Container>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 id="soon-title" className="font-serif mt-5 text-[40px] lg:text-[52px] leading-[1.1] text-black">{title}</h1>
          <p className="mx-auto mt-5 max-w-[440px] text-[17px] leading-[1.6] text-[#5C5C5C]">
            {t.body} <a href="mailto:hello@tefiai.com" className="text-black underline underline-offset-4">hello@tefiai.com</a>
          </p>
          <Pill href="/" variant="secondary" className="mt-9">{t.back}</Pill>
        </Container>
      </section>
    </MarketingLayout>
  );
}
